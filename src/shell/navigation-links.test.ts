// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ASK_API_ROUTES } from "@/modules/asks/contract";
import { introsManifest } from "@/modules/intros/manifest";
import { SOURCE_CODE_URL } from "@/components/source-code-link";
import { API_ROUTES, ROUTES } from "@/platform/http/routes";

import { buildShellNavigation } from "./navigation";
import { readSettingsLinks } from "./settings-links";
import { FounderViewStrip, MenuTabOutlines, SidebarNavigation, TabBar } from "./navigation-links";
import { endPress, PressEnd, PRESSED_TIMEOUT_MS } from "./pressed-tab";
import { PhoneAccountButton, SidebarMember } from "./user-menu";

const location = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("next/navigation", () => ({ usePathname: () => location.pathname }));
// Marks the app's own links, so a test can tell them from a plain full-page link.
vi.mock("next/link", async () => {
  const { createElement: create } = await import("react");
  return { default: (props: Record<string, unknown>) => create("a", { ...props, "data-app-link": "" }) };
});

function stubCounts(unreadCount: number) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (path: string) => {
      if (path === API_ROUTES.introCounts) {
        return new Response(JSON.stringify({ waitingOnYou: 0, updates: 0 }), { headers: { "Content-Type": "application/json" } });
      }
      if (path === ASK_API_ROUTES.counts) {
        return new Response(JSON.stringify({ newOffers: 0 }), { headers: { "Content-Type": "application/json" } });
      }
      if (path !== API_ROUTES.messageUnreadCount) throw new Error(`Unexpected request to ${path}`);
      return new Response(JSON.stringify({ unreadCount }), { headers: { "Content-Type": "application/json" } });
    }),
  );
}

function renderWithClient(element: ReturnType<typeof createElement>, staleTime?: number) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, ...(staleTime === undefined ? {} : { staleTime }) } } });
  render(createElement(QueryClientProvider, { client: queryClient }, element));
  return queryClient;
}

type ShellPartOptions = { isAdmin?: boolean; enabledIds?: readonly string[]; badges?: Record<string, number> };

function renderShellPart(part: typeof TabBar | typeof SidebarNavigation, { isAdmin = false, enabledIds, badges = {} }: ShellPartOptions = {}) {
  stubCounts(0);
  const navigation = enabledIds ? buildShellNavigation(new Set(enabledIds), isAdmin) : buildShellNavigation(undefined, isAdmin);
  renderWithClient(createElement(part, { navigation, isAdmin, badges }), Number.POSITIVE_INFINITY);
}

function readNames(label: string) {
  return Array.from(screen.getByRole("navigation", { name: label }).querySelectorAll("a"), (link) => link.textContent);
}

// The sheets (the More tab's, the avatar menu's) ask the window's width; jsdom has no matchMedia.
beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }));
});

afterEach(() => {
  endPress();
  cleanup();
  vi.unstubAllGlobals();
  location.pathname = ROUTES.feed;
});

function readMoreTab() {
  return within(screen.getByRole("navigation", { name: "Sections" })).getByRole("button", { name: /More/ });
}

describe("the phone tab bar", () => {
  it("shows a member five tabs, Rooms first, then a More tab", () => {
    renderShellPart(TabBar);

    expect(readNames("Sections")).toEqual(["Rooms", "Today", "Asks", "People", "Inbox"]);
    const bar = screen.getByRole("navigation", { name: "Sections" });
    expect(bar.dataset.count).toBe("6");
    expect(bar.style.gridTemplateColumns).toBe("repeat(6, 1fr)");
    expect(readMoreTab().getAttribute("data-index")).toBe("5");
  });

  it("opens the rooms with no slot from More, each a row with its count", () => {
    renderShellPart(TabBar, { badges: { "intros-waiting": 2, "intros-for-you": 1 } });

    fireEvent.click(readMoreTab());

    const sheet = screen.getByRole("dialog", { name: "More" });
    const rows = within(sheet).getAllByRole("link");
    expect(rows.map((row) => row.getAttribute("href"))).toEqual([ROUTES.intros, "/feed", "/jobs", "/perks", "/library"]);
    expect(rows.map((row) => row.textContent)).toEqual(["Intros3", "Feed", "Jobs", "Perks", "Library"]);
    expect(within(rows[0] as HTMLElement).getByRole("img", { name: "3 need your attention" })).toBeTruthy();
  });

  it("adds up the counts of the rooms under More on the More tab, and shows no More while every room has a slot", () => {
    renderShellPart(TabBar, { badges: { "intros-waiting": 2, "intros-for-you": 1 } });
    expect(within(readMoreTab()).getByRole("img", { name: "3 need your attention" }).textContent).toBe("3");
    cleanup();

    renderShellPart(TabBar, { enabledIds: ["members", "admin", "voice", "asks", "messages"] });
    expect(readNames("Sections")).toEqual(["Rooms", "Today", "Asks", "People", "Inbox"]);
    expect(screen.queryByRole("button", { name: /More/ })).toBeNull();
    expect(screen.getByRole("navigation", { name: "Sections" }).dataset.count).toBe("5");
  });

  it("lights More while a room it holds is the page shown, and moves the indicator onto it", () => {
    location.pathname = "/jobs/yours";
    renderShellPart(TabBar);

    const bar = screen.getByRole("navigation", { name: "Sections" });
    expect(readMoreTab().getAttribute("aria-current")).toBe("page");
    expect(bar.querySelectorAll('a[aria-current="page"]')).toHaveLength(0);
    expect(bar.querySelector<HTMLElement>('[data-slot="tab-indicator"]')?.style.getPropertyValue("--tab-i")).toBe("5");
  });

  it("fits the tabs in equal columns, More included", () => {
    renderShellPart(TabBar, { isAdmin: true });

    const bar = screen.getByRole("navigation", { name: "Sections" });
    expect(bar.style.gridTemplateColumns).toBe("repeat(6, 1fr)");
    expect(bar.dataset.count).toBe("6");
  });

  it("leaves out the tab of a module that is off", () => {
    renderShellPart(TabBar, { enabledIds: ["feed", "members", introsManifest.id, "admin"] });

    expect(readNames("Sections")).toEqual(["Today", "People"]);
    fireEvent.click(readMoreTab());
    expect(within(screen.getByRole("dialog", { name: "More" })).getAllByRole("link").map((row) => row.textContent)).toEqual(["Intros", "Feed"]);
  });

  it("gives an admin on member pages the same five tabs (the console is in the avatar menu)", () => {
    renderShellPart(TabBar, { isAdmin: true });

    expect(readNames("Sections")).toEqual(["Rooms", "Today", "Asks", "People", "Inbox"]);
  });

  it("shows the console's five tabs in the console", () => {
    location.pathname = ROUTES.adminInvites;
    renderShellPart(TabBar, { isAdmin: true });

    expect(readNames("Sections")).toEqual(["Home", "Asks", "Members", "Announce", "Set up"]);
    expect(screen.getByRole("link", { name: "Members" }).getAttribute("aria-current")).toBe("page");
  });

  it("lights a tapped tab at once, while aria-current stays on the page shown until the address changes", () => {
    location.pathname = ROUTES.today;
    renderShellPart(TabBar);
    const bar = screen.getByRole("navigation", { name: "Sections" });
    const people = within(bar).getByRole("link", { name: /People/ });

    fireEvent.pointerDown(people, { button: 0 });

    expect(people.getAttribute("data-pressed")).toBe("true");
    expect(people.getAttribute("aria-current")).toBeNull();
    expect(within(bar).getByRole("link", { name: /Today/ }).getAttribute("aria-current")).toBe("page");
    expect(bar.getAttribute("data-pressing")).toBe("true");
  });

  it("puts the bar's one indicator on the current tab and moves it to a pressed tab until the press ends", () => {
    location.pathname = ROUTES.today;
    renderShellPart(TabBar);
    const bar = screen.getByRole("navigation", { name: "Sections" });
    const indicator = bar.querySelector<HTMLElement>('[data-slot="tab-indicator"]');

    expect(bar.querySelectorAll('[data-slot="tab-indicator"]')).toHaveLength(1);
    expect(bar.style.getPropertyValue("--tab-n")).toBe("6");
    expect(indicator?.style.getPropertyValue("--tab-i")).toBe("1");
    expect(indicator?.hasAttribute("data-off")).toBe(false);

    fireEvent.pointerDown(within(bar).getByRole("link", { name: /People/ }), { button: 0 });
    expect(bar.style.getPropertyValue("--tab-press-i")).toBe("3");

    act(() => endPress());
    expect(bar.style.getPropertyValue("--tab-press-i")).toBe("");
  });

  it("hides the indicator where no tab is current", () => {
    location.pathname = ROUTES.editCard;
    renderShellPart(TabBar);

    expect(screen.getByRole("navigation", { name: "Sections" }).querySelector('[data-slot="tab-indicator"]')?.hasAttribute("data-off")).toBe(true);
  });

  it("takes the shown tab back to the top instead of loading it again", () => {
    location.pathname = ROUTES.today;
    window.history.replaceState(null, "", ROUTES.today);
    const scrollTo = vi.fn();
    vi.stubGlobal("scrollTo", scrollTo);
    renderShellPart(TabBar);
    const today = within(screen.getByRole("navigation", { name: "Sections" })).getByRole("link", { name: /Today/ });

    const isNotPrevented = fireEvent.click(today, { button: 0 });

    expect(isNotPrevented).toBe(false);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });

  it("shows the tapped tab's outline in place of the page until the new page comes, and only after a tap", () => {
    location.pathname = ROUTES.today;
    window.history.replaceState(null, "", ROUTES.today);
    stubCounts(0);
    const navigation = buildShellNavigation(undefined, false);
    const shell = () =>
      createElement(
        "div",
        null,
        createElement(
          "div",
          { "data-slot": "page-width" },
          createElement("div", { "data-slot": "page" }, createElement("h1", null, "Today's page")),
          createElement(PressEnd),
          createElement(MenuTabOutlines, { navigation, isAdmin: false }),
        ),
        createElement(TabBar, { navigation, isAdmin: false, badges: {} }),
      );
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: Number.POSITIVE_INFINITY } } });
    const view = render(createElement(QueryClientProvider, { client: queryClient }, shell()));
    const html = document.documentElement;
    const page = () => screen.getByText("Today's page").parentElement as HTMLElement;
    const people = within(screen.getByRole("navigation", { name: "Sections" })).getByRole("link", { name: /People/ });
    const today = within(screen.getByRole("navigation", { name: "Sections" })).getByRole("link", { name: /Today/ });
    expect(getComputedStyle(page()).display).not.toBe("none");

    // A finger on the tab lights it, but the page stays until the tap.
    fireEvent.pointerDown(people, { button: 0 });
    expect(html.getAttribute("data-pending-tab")).toBeNull();

    fireEvent.click(people, { button: 0 });
    expect(html.getAttribute("data-pending-tab")).toBe(ROUTES.people);
    const outline = document.querySelector('[data-slot="tab-outline"][data-for="/people"]') as HTMLElement;
    expect(within(outline).getByRole("heading", { name: "People" })).toBeTruthy();
    expect(getComputedStyle(outline).display).toBe("block");
    expect(getComputedStyle(page()).display).toBe("none");

    // The address changes (the new page commits): no outline, nothing pressed.
    location.pathname = ROUTES.people;
    window.history.replaceState(null, "", ROUTES.people);
    view.rerender(createElement(QueryClientProvider, { client: queryClient }, shell()));
    expect(html.getAttribute("data-pending-tab")).toBeNull();
    expect(people.getAttribute("data-pressed")).toBeNull();

    // Back to Today (Back, the iOS back swipe): Today's own page, not People's outline.
    location.pathname = ROUTES.today;
    window.history.replaceState(null, "", ROUTES.today);
    view.rerender(createElement(QueryClientProvider, { client: queryClient }, shell()));
    expect(html.getAttribute("data-pending-tab")).toBeNull();
    expect(getComputedStyle(page()).display).not.toBe("none");

    // Tapping the tab already shown lights nothing; tapped while another tab's page is on the way, it gives that tab
    // up (the router keeps this page, so the address never changes to end the press).
    fireEvent.pointerDown(today, { button: 0 });
    fireEvent.click(today, { button: 0 });
    expect(today.getAttribute("data-pressed")).toBeNull();
    fireEvent.click(people, { button: 0 });
    expect(html.getAttribute("data-pending-tab")).toBe(ROUTES.people);
    fireEvent.pointerDown(today, { button: 0 });
    expect(html.getAttribute("data-pending-tab")).toBeNull();
    expect(people.getAttribute("data-pressed")).toBeNull();
    expect(getComputedStyle(page()).display).not.toBe("none");
  });

  it("lets go of every press mark, also when the pressed link left the page (a view switch)", () => {
    location.pathname = ROUTES.today;
    window.history.replaceState(null, "", ROUTES.today);
    renderShellPart(TabBar);
    const bar = screen.getByRole("navigation", { name: "Sections" });
    const people = within(bar).getByRole("link", { name: /People/ });
    fireEvent.pointerDown(people, { button: 0 });
    people.remove();

    endPress();

    expect(bar.hasAttribute("data-pressing")).toBe(false);
    expect(document.querySelectorAll("[data-pressed]").length).toBe(0);
  });

  it("forgets a press after a while, and a ⌘-click lights nothing", () => {
    vi.useFakeTimers();
    location.pathname = ROUTES.today;
    renderShellPart(TabBar);
    const people = within(screen.getByRole("navigation", { name: "Sections" })).getByRole("link", { name: /People/ });

    fireEvent.pointerDown(people, { button: 0 });
    act(() => vi.advanceTimersByTime(PRESSED_TIMEOUT_MS));

    expect(people.getAttribute("data-pressed")).toBeNull();

    fireEvent.click(people, { button: 0, metaKey: true });

    expect(people.getAttribute("data-pressed")).toBeNull();
    vi.useRealTimers();
  });

  it("lights nothing on My profile", () => {
    location.pathname = ROUTES.editCard;
    renderShellPart(TabBar);

    expect(screen.getByRole("navigation", { name: "Sections" }).querySelector("[aria-current]")).toBeNull();
  });

  it("lights People on a member's profile, and More on an intro (Intros has no slot)", () => {
    location.pathname = "/people/abc";
    renderShellPart(TabBar);
    expect(screen.getByRole("link", { name: "People" }).getAttribute("aria-current")).toBe("page");
    cleanup();

    location.pathname = "/intros/abc";
    renderShellPart(TabBar);
    expect(screen.getByRole("link", { name: "Inbox" }).getAttribute("aria-current")).toBeNull();
    expect(readMoreTab().getAttribute("aria-current")).toBe("page");
  });

  it("counts unread messages and the intro asks waiting for your yes on the Inbox", () => {
    renderShellPart(TabBar, { badges: { messages: 1, "intros-waiting": 2, "intros-for-you": 1 } });

    const inboxTab = screen.getByRole("link", { name: /Inbox/ });
    expect(within(inboxTab).getByRole("img", { name: "4 new in your inbox" }).textContent).toBe("4");
  });

  it("shows a dot on Rooms while a room is live", () => {
    renderShellPart(TabBar, { badges: { live: 1 } });

    expect(within(screen.getByRole("link", { name: /Rooms/ })).getByRole("img", { name: "A room is live" }).textContent).toBe("");
  });
});

describe("the sidebar", () => {
  it("lists all ten rooms under Members, and lights Intros on an intro", () => {
    location.pathname = "/intros/abc";
    renderShellPart(SidebarNavigation, { badges: { "intros-waiting": 1 } });

    expect(screen.getByText("Members")).toBeTruthy();
    expect(readNames("Main")).toEqual(["Rooms", "Today", "Asks", "People", "Inbox1", "Intros1", "Feed", "Jobs", "Perks", "Library"]);
    expect(screen.getByRole("link", { name: /Intros/ }).getAttribute("aria-current")).toBe("page");
  });

  it("lists the six console items under Console on console pages", () => {
    location.pathname = ROUTES.adminVillage;
    renderShellPart(SidebarNavigation, { isAdmin: true });

    expect(screen.getByText("Console")).toBeTruthy();
    expect(readNames("Main")).toEqual(["Home", "Members", "Asks & intros", "Announce", "Report", "Set up"]);
    expect(screen.getByRole("link", { name: "Set up" }).getAttribute("aria-current")).toBe("page");
  });
});

describe("the Inbox count", () => {
  it("follows the unread count the server reports", async () => {
    stubCounts(4);
    const queryClient = renderWithClient(createElement(TabBar, { navigation: buildShellNavigation(), isAdmin: false, badges: { messages: 1 } }));

    await queryClient.invalidateQueries();

    await waitFor(() => expect(screen.getByRole("img", { name: "4 new in your inbox" })).toBeTruthy());
  });
});

describe("the founder-view strip", () => {
  it("shows on member pages only", () => {
    render(createElement(FounderViewStrip, { name: "Maya Ortiz" }));
    expect(screen.getByText(/What members see. You are Maya Ortiz, an admin./)).toBeTruthy();
    cleanup();

    location.pathname = ROUTES.adminReport;
    render(createElement(FounderViewStrip, { name: "Maya Ortiz" }));
    expect(screen.queryByText(/Founder view/)).toBeNull();
  });
});

describe("the Settings list", () => {
  it("is one list for the avatar menu and My profile, Your network and Our jobs only while their feature is on", () => {
    expect(readSettingsLinks(new Set()).map(({ label }) => label)).toEqual(["My card", "Privacy", "Alerts", "Email", "Booking link", "Your data", "How you sign in"]);
    expect(buildShellNavigation(new Set(["network", "job-board"])).settings.map(({ label }) => label)).toEqual(
      readSettingsLinks(new Set(["network", "job-board"])).map(({ label }) => label),
    );
  });
});

describe("the avatar menu", () => {
  const MAYA = { id: "maya", name: "Maya Ortiz", email: "maya@example.com", image: null, isAdmin: true };
  const MEMBER_VIEW_ITEMS = [
    ...["My card", "Privacy", "Alerts", "Email", "Booking link", "Your network", "Our jobs", "Your data", "How you sign in"],
    ...["Admin console", "Dark mode", "Sign out"],
  ];
  const MORE_ROOMS = ["Intros", "Feed", "Jobs", "Perks", "Library"];

  // From 1000 px: the dropdown under the member's name at the sidebar's foot.
  async function openMenu(pathname: string) {
    location.pathname = pathname;
    stubCounts(0);
    renderWithClient(createElement(SidebarMember, { member: MAYA, navigation: buildShellNavigation(undefined, true) }));
    fireEvent.keyDown(screen.getByRole("button", { name: "Your menu: Maya Ortiz" }), { key: "ArrowDown" });
    return screen.findByRole("menu");
  }

  // On a phone: the sheet the top bar's avatar opens.
  async function openSheet(pathname: string) {
    location.pathname = pathname;
    stubCounts(0);
    renderWithClient(createElement(PhoneAccountButton, { member: MAYA, navigation: buildShellNavigation(undefined, true) }));
    fireEvent.click(screen.getByRole("button", { name: "Your menu" }));
    return screen.findByRole("dialog", { name: "Maya Ortiz" });
  }

  function readSheetRows(sheet: HTMLElement) {
    return Array.from(sheet.querySelectorAll(".fh-menu-row"), (row) => row.textContent?.replace(/(On|Off)$/, ""));
  }

  it("holds the Settings list, the console, Dark mode and Sign out, with no More (every room is a tab)", async () => {
    const menu = await openMenu(ROUTES.today);
    const items = Array.from(menu.querySelectorAll("[role^='menuitem']"), (item) => item).map((item) => item.textContent?.replace(/(On|Off)$/, ""));

    expect(items).toEqual(MEMBER_VIEW_ITEMS);
    expect(within(menu).getByText("Settings")).toBeTruthy();
    expect(within(menu).queryByText("More")).toBeNull();
    expect(within(menu).getByRole("menuitem", { name: "Alerts" }).getAttribute("href")).toBe(ROUTES.alerts);
  });

  it("offers the founder view from the console, and the Report (no phone tab), with no member pages", async () => {
    const menu = await openMenu(ROUTES.adminMembers);

    expect(within(menu).getByRole("menuitem", { name: "See it as a founder" })).toBeTruthy();
    expect(within(menu).queryByRole("menuitem", { name: "Admin console" })).toBeNull();
    expect(within(menu).queryByRole("menuitem", { name: "Perks" })).toBeNull();
    expect(within(menu).getByRole("menuitem", { name: "Report" }).getAttribute("href")).toBe(ROUTES.adminReport);
  });

  it("is a sheet on a phone with the dropdown's items in the same order, then the source code row last", async () => {
    const sheet = await openSheet(ROUTES.today);

    expect(readSheetRows(sheet)).toEqual([...MEMBER_VIEW_ITEMS, "Source code (AGPL-3.0)"]);
    expect(within(sheet).getByRole("heading", { name: "Settings" })).toBeTruthy();
    expect(within(sheet).queryByRole("heading", { name: "More" })).toBeNull();
    expect(within(sheet).getByRole("link", { name: "Alerts" }).getAttribute("href")).toBe(ROUTES.alerts);
    expect(within(sheet).getByRole("link", { name: /Source code/ }).getAttribute("href")).toBe(SOURCE_CODE_URL);
    expect(within(sheet).getByRole("switch", { name: /Dark mode/ }).getAttribute("aria-checked")).toBe("false");
  });

  it("keeps the console's items in the phone sheet, with the founder view, then the source code row", async () => {
    const sheet = await openSheet(ROUTES.adminMembers);
    const rows = readSheetRows(sheet);

    expect(rows).toContain("Report");
    expect(rows).not.toContain("Perks");
    expect(rows.slice(-4)).toEqual(["See it as a founder", "Dark mode", "Sign out", "Source code (AGPL-3.0)"]);
  });

  it("keeps More in the store app's sheet, whose native bar has no More tab yet", async () => {
    vi.stubGlobal("CommonhallApp", { version: 1, platform: "ios", openRoom: () => {} });
    const sheet = await openSheet(ROUTES.today);

    expect(within(sheet).getByRole("heading", { name: "More" })).toBeTruthy();
    expect(readSheetRows(sheet).slice(9, 14)).toEqual(MORE_ROOMS);
    expect(within(sheet).getByRole("link", { name: "Intros" }).getAttribute("href")).toBe(ROUTES.intros);
  });

  it("closes the sheet when a row is followed", async () => {
    const sheet = await openSheet(ROUTES.today);
    fireEvent.click(within(sheet).getByRole("link", { name: "Alerts" }));

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
