import { BriefcaseBusiness } from "lucide-react";

import { MODULE_KINDS, NAVIGATION_SECTIONS, type ToggleableManifest } from "../../platform/modules/manifest.ts";
import { JOB_BOARD_ADMIN_API_PREFIX, JOB_BOARD_API_PREFIX, JOB_BOARD_PAGES } from "./contract.ts";

export const jobBoardManifest = {
  kind: MODULE_KINDS.toggleable,
  id: "job-board",
  label: "Jobs",
  description: "Founders show their companies' open jobs, pulled from their hiring tool every hour.",
  turnOffNote: "Linked hiring tools and their jobs are kept, and come back when you turn this on again. The public board and the website widget stop too.",
  icon: BriefcaseBusiness,
  // Off on a new install (go-live, 2026-12-09). An install set up before then had it on, and migration 0052 wrote
  // that down, so it stays on there. The public board (job_board_public) starts off too.
  isOnByDefault: false,
  needsVillage: false,
  requires: [],
  navigation: [{ label: "Jobs", href: JOB_BOARD_PAGES.board, icon: BriefcaseBusiness, section: NAVIGATION_SECTIONS.primary }],
  adminTabs: [{ label: "Jobs", href: JOB_BOARD_PAGES.admin }],
  paths: {
    pages: [JOB_BOARD_PAGES.board, JOB_BOARD_PAGES.admin, JOB_BOARD_PAGES.publicPage],
    api: [JOB_BOARD_API_PREFIX, JOB_BOARD_ADMIN_API_PREFIX],
  },
} satisfies ToggleableManifest;
