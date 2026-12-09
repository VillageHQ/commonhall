import { LibraryBig } from "lucide-react";

import { MODULE_KINDS, NAVIGATION_SECTIONS, type ToggleableManifest } from "../../platform/modules/manifest.ts";
import { LIBRARY_API_PREFIX, LIBRARY_PAGE, LIBRARY_PAGE_TITLE } from "./contract.ts";

export const libraryManifest = {
  kind: MODULE_KINDS.toggleable,
  id: "library",
  label: LIBRARY_PAGE_TITLE,
  description: "Members share AI skills, agents, prompts and tool connections across the portfolio, with upvotes and a leaderboard.",
  turnOffNote: "Shared items, their files, upvotes and reviews are kept, and come back when you turn this on again.",
  icon: LibraryBig,
  // Off on a new install (go-live, 2026-12-09). An install set up before then had it on, and migration 0052 wrote
  // that down, so it stays on there.
  isOnByDefault: false,
  needsVillage: false,
  requires: [],
  navigation: [{ label: LIBRARY_PAGE_TITLE, href: LIBRARY_PAGE, icon: LibraryBig, section: NAVIGATION_SECTIONS.primary }],
  adminTabs: [],
  paths: { pages: [LIBRARY_PAGE], api: [LIBRARY_API_PREFIX] },
} satisfies ToggleableManifest;
