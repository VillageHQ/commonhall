"use client";

import { useQuery } from "@tanstack/react-query";
import { ChevronRight, Ellipsis, Eye } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";

import { Sheet } from "@/components/ui/sheet";

import { askCountsQuery } from "@/modules/asks/queries";
import { introCountsQuery } from "@/modules/intros/queries";
import { unreadCountQuery } from "@/modules/messages/queries";
import { ROUTES } from "@/platform/http/routes";

import {
  CONSOLE_TAB_ORDER,
  describeBadge,
  describeNavigationBadge,
  NAVIGATION_BADGES,
  readConsoleKey,
  readConsoleTabKey,
  readMemberKey,
  readMemberTabKey,
  readShellMode,
  SHELL_MODES,
  type NavigationBadgeCounts,
  type ShellMode,
  type ShellNavigation,
  type ShellNavigationItem,
} from "./navigation-rules";
import { readPressHandlers, TabOutlines } from "./pressed-tab";
import { toPathname } from "./tab-outlines";

// A plain link where the page needs a full load (its own security headers), the app's link elsewhere.
function NavigationLink({ isFullPageLoad, ...linkProps }: ComponentProps<typeof Link> & { href: string; isFullPageLoad?: boolean }) {
  return isFullPageLoad ? <a {...linkProps} /> : <Link {...linkProps} />;
}

// The parts page shows the menus at a fixed address; everywhere else they follow the page.
export function useShellMode(isAdmin: boolean, pathnameOverride?: string): ShellMode {
  const pathname = usePathname();
  return readShellMode(pathnameOverride ?? pathname, isAdmin);
}

function hasBadge(items: readonly ShellNavigationItem[], badge: string) {
  return items.some((item) => item.badge === badge);
}

// The counts that change while a member stays on a page: unread messages, the intro asks waiting for their yes
// (as the introducer; the asks where they are the person asked for come with the page), and new offers on their asks.
// The Inbox count adds the waiting intro asks (its list shows them first); the Intros item shows them alone.
function useLiveBadges(items: readonly ShellNavigationItem[], badges: NavigationBadgeCounts): NavigationBadgeCounts {
  const hasInbox = hasBadge(items, NAVIGATION_BADGES.inbox);
  const hasIntros = (hasInbox || hasBadge(items, NAVIGATION_BADGES.intros)) && badges[NAVIGATION_BADGES.introsWaiting] !== undefined;
  const { data } = useQuery({
    ...unreadCountQuery(),
    enabled: hasInbox && badges[NAVIGATION_BADGES.messages] !== undefined,
    initialData: { unreadCount: badges[NAVIGATION_BADGES.messages] ?? 0 },
  });
  const { data: introCounts } = useQuery({
    ...introCountsQuery(),
    enabled: hasIntros,
    initialData: { waitingOnYou: badges[NAVIGATION_BADGES.introsWaiting] ?? 0, updates: 0, outcomesDue: 0 },
  });
  const { data: askCounts } = useQuery({
    ...askCountsQuery(),
    enabled: hasBadge(items, NAVIGATION_BADGES.asks),
    initialData: { newOffers: badges[NAVIGATION_BADGES.asks] ?? 0 },
  });
  const introsWaiting = hasIntros ? introCounts.waitingOnYou + (badges[NAVIGATION_BADGES.introsForYou] ?? 0) : 0;
  return {
    ...badges,
    [NAVIGATION_BADGES.inbox]: data.unreadCount + introsWaiting,
    [NAVIGATION_BADGES.intros]: introsWaiting,
    [NAVIGATION_BADGES.asks]: askCounts.newOffers,
  };
}

type NavigationBadgeProps = { count: number | undefined; description?: string };

// A count beside a menu item or on a tab: Commonhall's small Ink badge.
export function NavigationBadge({ count, description }: NavigationBadgeProps) {
  if (!count) return null;
  return (
    <span role="img" aria-label={description ?? describeBadge(count)} className="fh-badge">
      {count}
    </span>
  );
}

// On a tab the dot takes the count's place (frame.css, .fh-tab-dot).
const LIVE_DOT_PLACES = { sidebar: "ml-auto", tab: "fh-tab-dot" } as const;

// The Rooms item's dot while a room is live: a dot in the ribbon colour (Rooms' own live dot), not a number.
function LiveDot({ count, place }: { count: number | undefined; place: keyof typeof LIVE_DOT_PLACES }) {
  if (!count) return null;
  return (
    <span
      role="img"
      aria-label={describeNavigationBadge(NAVIGATION_BADGES.live, count)}
      data-slot="live-dot"
      className={`inline-block size-2 shrink-0 rounded-full bg-[var(--ribbon)] ${LIVE_DOT_PLACES[place]}`}
    />
  );
}

function ItemBadge({ item, badges, place }: { item: ShellNavigationItem; badges: NavigationBadgeCounts; place: keyof typeof LIVE_DOT_PLACES }) {
  const count = item.badge ? badges[item.badge] : undefined;
  if (item.badge === NAVIGATION_BADGES.live) return <LiveDot count={count} place={place} />;
  return <NavigationBadge count={count} description={item.badge && count ? describeNavigationBadge(item.badge, count) : undefined} />;
}

type ShellNavigationProps = { navigation: ShellNavigation; isAdmin: boolean; badges: NavigationBadgeCounts; pathname?: string };

function useCurrentItems({ navigation, isAdmin, pathname: pathnameOverride }: Omit<ShellNavigationProps, "badges">) {
  const currentPathname = usePathname();
  const pathname = pathnameOverride ?? currentPathname;
  const mode = readShellMode(pathname, isAdmin);
  const items = mode === SHELL_MODES.console ? navigation.console : navigation.member;
  const currentKey = mode === SHELL_MODES.console ? readConsoleKey(pathname) : readMemberKey(pathname, items);
  const currentTabKey = mode === SHELL_MODES.console ? readConsoleTabKey(pathname) : readMemberTabKey(pathname, items);
  return { mode, items, currentKey, currentTabKey };
}

// The outlines of this menu's places (smooth-app Part A), shown when one is tapped: pressed-tab.tsx.
export function MenuTabOutlines({ navigation, isAdmin }: Omit<ShellNavigationProps, "badges">) {
  const { items } = useCurrentItems({ navigation, isAdmin });
  return <TabOutlines hrefs={items.filter((item) => !item.isFullPageLoad).map((item) => item.href)} />;
}

// The sidebar's menu (crops shell-sidebar-member.png, shell-sidebar-admin.png): a group label, then flat links; the
// current one is a Leaf pill with its icon in the fund colour.
export function SidebarNavigation({ navigation, isAdmin, badges, pathname }: ShellNavigationProps) {
  const { mode, items, currentKey } = useCurrentItems({ navigation, isAdmin, pathname });
  const liveBadges = useLiveBadges(items, badges);
  return (
    <nav aria-label="Main">
      <div className="fh-grp">{mode === SHELL_MODES.console ? "Console" : "Members"}</div>
      {items.map((item) => (
        <NavigationLink
          key={item.key}
          href={item.href}
          isFullPageLoad={item.isFullPageLoad}
          aria-current={item.key === currentKey ? "page" : undefined}
          {...(item.isFullPageLoad ? {} : readPressHandlers(item.href))}
        >
          {item.icon}
          <span>{item.label}</span>
          <ItemBadge item={item} badges={liveBadges} place="sidebar" />
        </NavigationLink>
      ))}
    </nav>
  );
}

// The console's tabs keep their own order (Home · Asks · Members · Announce · Set up), not the sidebar's.
function orderTabs(tabs: readonly ShellNavigationItem[], mode: ShellMode) {
  if (mode !== SHELL_MODES.console) return tabs;
  return [...tabs].sort((first, second) => CONSOLE_TAB_ORDER.indexOf(first.key) - CONSOLE_TAB_ORDER.indexOf(second.key));
}

// The More tab's own badge: the counts of the items it holds added up, and a live dot while a room among them is live.
function MoreBadge({ items, badges }: { items: readonly ShellNavigationItem[]; badges: NavigationBadgeCounts }) {
  const count = items.reduce((sum, item) => sum + (item.badge && item.badge !== NAVIGATION_BADGES.live ? (badges[item.badge] ?? 0) : 0), 0);
  if (count) return <NavigationBadge count={count} />;
  const live = items.some((item) => item.badge === NAVIGATION_BADGES.live) ? badges[NAVIGATION_BADGES.live] : undefined;
  return <LiveDot count={live} place="tab" />;
}

type MoreTabProps = { items: readonly ShellNavigationItem[]; badges: NavigationBadgeCounts; isCurrent: boolean; index: number };

// The bar's last slot on a member's phone (restore-tabs SPEC): it opens the rooms with no slot of their own (Intros,
// Feed, Jobs, Perks, Library) as a sheet, one row each with its count. It lights while one of them is the page shown.
function MoreTab({ items, badges, isCurrent, index }: MoreTabProps) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  return (
    <Sheet
      isOpen={isOpen}
      onOpen={() => setIsOpen(true)}
      onClose={close}
      className="fh-menu-sheet fh-more-sheet"
      title="More"
      trigger={
        <button type="button" data-slot="more-tab" data-index={index} aria-current={isCurrent ? "page" : undefined} aria-haspopup="dialog" className="fh-tab-more">
          <Ellipsis aria-hidden="true" className="fh-i" strokeWidth={1.5} />
          <span className="fh-tab-label">More</span>
          <MoreBadge items={items} badges={badges} />
        </button>
      }
    >
      <ul className="fh-menu-group" aria-label="More rooms" data-slot="more-sheet">
        {items.map((item) => (
          <li key={item.key}>
            <NavigationLink href={item.href} isFullPageLoad={item.isFullPageLoad} className="fh-menu-row" onClick={close}>
              {item.icon}
              <span>{item.label}</span>
              <ItemBadge item={item} badges={badges} place="sidebar" />
              <ChevronRight aria-hidden="true" strokeWidth={1.5} className="fh-menu-chev" />
            </NavigationLink>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

// The phone's bottom bar (ui-polish Part 2): equal columns, a 24 px icon over an 11 px label; the current tab is ink,
// and one 3×28 px indicator on the bar's top edge sits over it and slides to a pressed tab (frame.css). A member's bar
// holds the five items with a tabLabel and, while the menu has more, a More tab that opens the rest (restore-tabs).
// The console's bar keeps its own five: the switch between the console and the founder view lives in the avatar menu.
export function TabBar({ navigation, isAdmin, badges, pathname }: ShellNavigationProps) {
  const { mode, items, currentTabKey } = useCurrentItems({ navigation, isAdmin, pathname });
  const tabs = orderTabs(items.filter((item) => item.tabLabel), mode);
  const more = mode === SHELL_MODES.member ? items.filter((item) => !item.tabLabel) : [];
  const liveBadges = useLiveBadges(items, badges);
  const isMoreCurrent = more.some((item) => item.key === currentTabKey);
  const columns = tabs.length + (more.length > 0 ? 1 : 0);
  const currentIndex = isMoreCurrent ? tabs.length : tabs.findIndex((item) => item.key === currentTabKey);
  return (
    <nav
      aria-label="Sections"
      data-slot="tab-bar"
      data-count={columns}
      className="fh-tabbar"
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)`, "--tab-n": columns } as CSSProperties}
    >
      {tabs.map((item, index) => (
        <NavigationLink
          key={item.key}
          href={item.href}
          isFullPageLoad={item.isFullPageLoad}
          aria-current={item.key === currentTabKey ? "page" : undefined}
          data-index={index}
          {...(item.isFullPageLoad ? {} : readPressHandlers(item.href))}
        >
          {item.icon}
          <span className="fh-tab-label">{item.tabLabel}</span>
          <ItemBadge item={item} badges={liveBadges} place="tab" />
        </NavigationLink>
      ))}
      {more.length > 0 ? <MoreTab items={more} badges={liveBadges} isCurrent={isMoreCurrent} index={tabs.length} /> : null}
      <span
        aria-hidden="true"
        data-slot="tab-indicator"
        className="fh-tab-ind"
        data-off={currentIndex < 0 ? "" : undefined}
        style={{ "--tab-i": Math.max(currentIndex, 0) } as CSSProperties}
      />
    </nav>
  );
}

// The shell's outer box, marked with the view (`data-mode`: member or console) and, on a member tab's own page,
// `data-tab-root`: from 1000 px every member tab shares one content width (frame.css).
export function ShellFrame({ navigation, isAdmin, children }: { navigation: ShellNavigation; isAdmin: boolean; children: ReactNode }) {
  const pathname = usePathname();
  const mode = readShellMode(pathname, isAdmin);
  const isTabRoot = mode === SHELL_MODES.member && navigation.member.some((item) => toPathname(item.href) === pathname);
  return (
    <div data-slot="app-shell" data-mode={mode} data-tab-root={isTabRoot ? "" : undefined} className="fh-app">
      {children}
    </div>
  );
}

// The founder-view strip (crop shell-founder-view-strip.png): an admin on member pages sees what members see.
export function FounderViewStrip({ name, pathname }: { name: string; pathname?: string }) {
  const mode = useShellMode(true, pathname);
  if (mode === SHELL_MODES.console) return null;
  return (
    <div data-slot="founder-view-strip" className="fh-preview-strip">
      <Eye aria-hidden="true" className="fh-i fh-s" strokeWidth={1.5} />
      <span>
        <b>Founder view.</b> What members see. You are {name}, an admin.
      </span>
      <Link href={ROUTES.admin}>Back to console</Link>
    </div>
  );
}

// "Members", "Admin console" or "Founder view" under the fund's name.
export function useFundMarkSub(isAdmin: boolean, pathname?: string) {
  const mode = useShellMode(isAdmin, pathname);
  if (mode === SHELL_MODES.console) return "Admin console";
  return isAdmin ? "Founder view" : "Members";
}
