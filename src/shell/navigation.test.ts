import { readdirSync, statSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { NAVIGATION_SECTIONS } from "@/platform/modules/manifest";
import { ROUTES } from "@/platform/http/routes";

import { NAVIGATION, selectNavigationItems } from "./navigation";
import {
  CONSOLE_KEYS,
  describeBadge,
  describeNavigationBadge,
  isNavigationItemActive,
  MEMBER_KEYS,
  NAVIGATION_BADGES,
  readConsoleKey,
  readConsoleTabKey,
  readMemberKey,
  readMemberTabKey,
  readShellMode,
} from "./navigation-rules";

const APP_GROUP = resolve(import.meta.dirname, "../app/(app)");

function hasPage(href: string) {
  const directory = resolve(APP_GROUP, `.${href.split("?")[0]}`);
  return readdirSync(directory).includes("page.tsx") && statSync(directory).isDirectory();
}

const MEMBER_ITEMS = selectNavigationItems(NAVIGATION_SECTIONS.primary, false);
const ALL_ON = ["members", "admin", "voice", "asks", "messages", "intros", "network", "job-board", "perks", "library", "feed", "chat"];

// The phone bar's own slots (the items with a tabLabel); the rest open from its More tab.
function readTabs(enabledIds: readonly string[]) {
  return selectNavigationItems(NAVIGATION_SECTIONS.primary, false, new Set(enabledIds)).flatMap(({ tabLabel }) => (tabLabel ? [tabLabel] : []));
}

function readMore(enabledIds: readonly string[]) {
  return selectNavigationItems(NAVIGATION_SECTIONS.primary, false, new Set(enabledIds)).flatMap(({ tabLabel, label }) => (tabLabel ? [] : [label]));
}

describe("the navigation", () => {
  it("lists only routes with a page", () => {
    for (const { href } of NAVIGATION) {
      expect(hasPage(href)).toBe(true);
    }
  });

  it("lists a member's ten rooms in order, Rooms first", () => {
    expect(MEMBER_ITEMS.map(({ label }) => label)).toEqual(["Rooms", "Today", "Asks", "People", "Inbox", "Intros", "Feed", "Jobs", "Perks", "Library"]);
  });

  it("gives the first five a slot on the phone bar and opens the rest from More", () => {
    expect(readTabs(ALL_ON)).toEqual(["Rooms", "Today", "Asks", "People", "Inbox"]);
    expect(readMore(ALL_ON)).toEqual(["Intros", "Feed", "Jobs", "Perks", "Library"]);
  });

  it("points Intros at its own page, with its own count", () => {
    const intros = MEMBER_ITEMS.find(({ key }) => key === MEMBER_KEYS.intros);
    expect(intros?.href).toBe(ROUTES.intros);
    expect(intros?.badge).toBe(NAVIGATION_BADGES.intros);
  });

  it("drops a room while its module is off: Rooms, the Inbox with Messages, Intros with Intros", () => {
    expect(readTabs(ALL_ON.filter((id) => id !== "voice"))).toEqual(["Today", "Asks", "People", "Inbox"]);
    expect(readTabs(ALL_ON.filter((id) => id !== "messages"))).toEqual(["Rooms", "Today", "Asks", "People"]);
    expect(readMore(ALL_ON.filter((id) => id !== "messages"))).toEqual(["Intros", "Feed", "Jobs", "Perks", "Library"]);
    expect(readMore(ALL_ON.filter((id) => id !== "intros"))).toEqual(["Feed", "Jobs", "Perks", "Library"]);
    expect(readMore(["members", "admin", "messages"])).toEqual([]);
  });

  it("hides the console from members", () => {
    expect(selectNavigationItems(NAVIGATION_SECTIONS.admin, false)).toEqual([]);
  });

  it("lists the six console items for admins, five of them phone tabs", () => {
    const items = selectNavigationItems(NAVIGATION_SECTIONS.admin, true);

    expect(items.map(({ label }) => label)).toEqual(["Home", "Members", "Asks & intros", "Announce", "Report", "Set up"]);
    expect(items.map(({ href }) => href)).toEqual(["/admin", "/admin/members", "/admin/asks", "/admin/announcements", "/admin/report", "/admin/settings"]);
    expect(items.flatMap(({ tabLabel }) => (tabLabel ? [tabLabel] : []))).toEqual(["Home", "Members", "Asks", "Announce", "Set up"]);
  });

  it("hides Asks & intros while both are off, and points it at the intro log while only Intros is on", () => {
    const withIntros = selectNavigationItems(NAVIGATION_SECTIONS.admin, true, new Set(["members", "admin", "intros"]));
    const withNeither = selectNavigationItems(NAVIGATION_SECTIONS.admin, true, new Set(["members", "admin"]));

    expect(withIntros.find(({ key }) => key === CONSOLE_KEYS.asks)?.href).toBe(ROUTES.adminIntroLog);
    expect(withNeither.map(({ label }) => label)).toEqual(["Home", "Members", "Announce", "Report", "Set up"]);
  });

  describe("which item a page lights", () => {
    it("lights Today only on the root path", () => {
      expect(isNavigationItemActive(ROUTES.feed, ROUTES.feed)).toBe(true);
      expect(isNavigationItemActive(ROUTES.feed, ROUTES.people)).toBe(false);
    });

    it("doesn't match a path that only shares a prefix", () => {
      expect(isNavigationItemActive(ROUTES.admin, `${ROUTES.admin}-other`)).toBe(false);
    });

    it.each([
      [ROUTES.today, MEMBER_KEYS.today],
      [ROUTES.people, MEMBER_KEYS.people],
      ["/people/abc", MEMBER_KEYS.people],
      [ROUTES.findCandidates, MEMBER_KEYS.people],
      [ROUTES.editCard, null],
      [ROUTES.yourData, null],
      [ROUTES.alerts, null],
      ["/jobs/yours", MEMBER_KEYS.jobs],
      ["/library", MEMBER_KEYS.library],
      ["/inbox/123", MEMBER_KEYS.inbox],
      [ROUTES.newMessage, MEMBER_KEYS.inbox],
      [ROUTES.intros, MEMBER_KEYS.intros],
      ["/intros/abc", MEMBER_KEYS.intros],
      [ROUTES.introAsk, MEMBER_KEYS.intros],
      ["/rooms/abc", MEMBER_KEYS.rooms],
      [ROUTES.welcome, null],
    ])("%s lights the %s item", (pathname, tabKey) => {
      expect(readMemberTabKey(pathname, MEMBER_ITEMS)).toBe(tabKey);
    });

    it("lights My profile's item for its pages", () => {
      expect(readMemberKey(ROUTES.alerts, MEMBER_ITEMS)).toBe(MEMBER_KEYS.me);
    });

    it.each([
      [ROUTES.admin, CONSOLE_KEYS.home, CONSOLE_KEYS.home],
      [ROUTES.adminReport, CONSOLE_KEYS.report, CONSOLE_KEYS.home],
      [ROUTES.adminHealth, CONSOLE_KEYS.report, CONSOLE_KEYS.home],
      [ROUTES.adminIntroLog, CONSOLE_KEYS.asks, CONSOLE_KEYS.asks],
      ["/admin/asks", CONSOLE_KEYS.asks, CONSOLE_KEYS.asks],
      [ROUTES.adminInvites, CONSOLE_KEYS.members, CONSOLE_KEYS.members],
      [ROUTES.adminImport, CONSOLE_KEYS.members, CONSOLE_KEYS.members],
      [ROUTES.adminLinks, CONSOLE_KEYS.members, CONSOLE_KEYS.members],
      [ROUTES.adminCalls, CONSOLE_KEYS.members, CONSOLE_KEYS.members],
      ["/admin/announcements", CONSOLE_KEYS.announce, CONSOLE_KEYS.announce],
      [ROUTES.adminDigest, CONSOLE_KEYS.announce, CONSOLE_KEYS.announce],
      [ROUTES.adminWeeklyEmail, CONSOLE_KEYS.announce, CONSOLE_KEYS.announce],
      ["/admin/jobs", CONSOLE_KEYS.setup, CONSOLE_KEYS.setup],
      [ROUTES.adminVillage, CONSOLE_KEYS.setup, CONSOLE_KEYS.setup],
      [ROUTES.adminMail, CONSOLE_KEYS.setup, CONSOLE_KEYS.setup],
      [ROUTES.adminReports, CONSOLE_KEYS.setup, CONSOLE_KEYS.setup],
      [ROUTES.adminFeatures, CONSOLE_KEYS.setup, CONSOLE_KEYS.setup],
      [ROUTES.adminAuditLog, CONSOLE_KEYS.setup, CONSOLE_KEYS.setup],
      [ROUTES.adminSetup, CONSOLE_KEYS.setup, CONSOLE_KEYS.setup],
      [ROUTES.adminStart, CONSOLE_KEYS.setup, CONSOLE_KEYS.setup],
    ])("%s lights %s in the console and %s on the phone", (pathname, sidebarKey, tabKey) => {
      expect(readConsoleKey(pathname)).toBe(sidebarKey);
      expect(readConsoleTabKey(pathname)).toBe(tabKey);
    });

    it("shows the console only to an admin under /admin", () => {
      expect(readShellMode(ROUTES.adminMembers, true)).toBe("console");
      expect(readShellMode(ROUTES.feed, true)).toBe("member");
      expect(readShellMode(ROUTES.adminMembers, false)).toBe("member");
    });
  });

  it("describes badges for screen readers with correct grammar", () => {
    expect(describeBadge(1)).toBe("1 needs your attention");
    expect(describeBadge(3)).toBe("3 need your attention");
  });

  it("describes the Inbox count and the live dot in plain words", () => {
    expect(describeNavigationBadge(NAVIGATION_BADGES.inbox, 1)).toBe("1 new in your inbox");
    expect(describeNavigationBadge(NAVIGATION_BADGES.inbox, 2)).toBe("2 new in your inbox");
    expect(describeNavigationBadge(NAVIGATION_BADGES.live, 1)).toBe("A room is live");
    expect(describeNavigationBadge(NAVIGATION_BADGES.live, 2)).toBe("2 rooms are live");
  });

  it("describes the asks badge as new offers", () => {
    expect(describeNavigationBadge(NAVIGATION_BADGES.asks, 1)).toBe("1 new offer of help");
    expect(describeNavigationBadge(NAVIGATION_BADGES.asks, 3)).toBe("3 new offers of help");
  });

  it("describes the messages badge as unread messages", () => {
    expect(describeNavigationBadge(NAVIGATION_BADGES.messages, 1)).toBe("1 unread message");
    expect(describeNavigationBadge(NAVIGATION_BADGES.messages, 4)).toBe("4 unread messages");
  });
});
