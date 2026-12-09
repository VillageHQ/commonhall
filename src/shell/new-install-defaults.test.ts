import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { randomUUID } from "node:crypto";

import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Client } from "pg";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { z } from "zod";

import { MODULES } from "@/modules/registry";
import { libraryManifest } from "@/modules/library/manifest";
import { user } from "@/platform/database/auth-schema";
import { readEnabledModuleIds, saveModuleState } from "@/platform/modules/enablement";
import { createDisposableDatabase } from "@/test/database";

// The go-live defaults (charter go-live, Work item 2): a new install starts with the network, intros, asks, the
// directory, the weekly email and booking on, and Rooms, Feed, Jobs, Perks and the Library off. An install that was
// already set up keeps what it had: Jobs and the Library stay on where no admin chose, and a saved choice always wins.
const REPOSITORY_ROOT = resolve(import.meta.dirname, "../..");
const MIGRATIONS_FOLDER = join(REPOSITORY_ROOT, "drizzle");
const LAST_MIGRATION_BEFORE_NEW_DEFAULTS = "0051_voice_room_empty_since";
const MIGRATION_HOOK_TIMEOUT_MS = 120_000;

const journalSchema = z.looseObject({ version: z.string(), dialect: z.string(), entries: z.array(z.looseObject({ tag: z.string() })) });

function writeMigrationsUpTo(lastTag: string) {
  const folder = mkdtempSync(join(tmpdir(), "new-install-defaults-"));
  cpSync(MIGRATIONS_FOLDER, folder, { recursive: true });
  const journal = journalSchema.parse(JSON.parse(readFileSync(join(folder, "meta/_journal.json"), "utf8")));
  const lastIndex = journal.entries.findIndex(({ tag }) => tag === lastTag);
  writeFileSync(join(folder, "meta/_journal.json"), JSON.stringify({ ...journal, entries: journal.entries.slice(0, lastIndex + 1) }));
  return folder;
}

async function readModuleStates(client: Client) {
  const enabled = await readEnabledModuleIds(drizzle({ client }) as never, MODULES.map(({ manifest }) => manifest));
  return Object.fromEntries(MODULES.map(({ manifest }) => [manifest.id, enabled.has(manifest.id)]));
}

describe("the defaults a community starts with", () => {
  const savedRoomsDefault = process.env.ROOMS_ON_BY_DEFAULT;
  const cleanups: (() => Promise<void>)[] = [];

  async function openDatabase() {
    const disposable = await createDisposableDatabase();
    const client = new Client({ connectionString: disposable.connectionString });
    await client.connect();
    cleanups.push(async () => {
      await client.end();
      await disposable.destroy();
    });
    return client;
  }

  beforeAll(() => {
    delete process.env.ROOMS_ON_BY_DEFAULT;
  });

  afterEach(async () => {
    for (const cleanup of cleanups.splice(0)) await cleanup();
  }, MIGRATION_HOOK_TIMEOUT_MS);

  afterAll(() => {
    if (savedRoomsDefault !== undefined) process.env.ROOMS_ON_BY_DEFAULT = savedRoomsDefault;
  });

  it(
    "starts a new install with the network features on, and Rooms, Feed, Jobs, Perks and the Library off",
    async () => {
      const client = await openDatabase();
      await migrate(drizzle({ client }), { migrationsFolder: MIGRATIONS_FOLDER });

      expect(await readModuleStates(client)).toMatchObject({
        network: true,
        intros: true,
        asks: true,
        members: true,
        voice: false,
        feed: false,
        "job-board": false,
        perks: false,
        library: false,
      });
    },
    MIGRATION_HOOK_TIMEOUT_MS,
  );

  it(
    "keeps Jobs and the Library on for an install that was already set up, and keeps an admin's saved choice",
    async () => {
      const client = await openDatabase();
      const partial = writeMigrationsUpTo(LAST_MIGRATION_BEFORE_NEW_DEFAULTS);
      cleanups.push(async () => rmSync(partial, { recursive: true, force: true }));
      await migrate(drizzle({ client }), { migrationsFolder: partial });
      const memberId = randomUUID();
      await drizzle({ client }).insert(user).values({ id: memberId, name: "Old Member", email: `${memberId}@example.com`, emailVerified: true });
      await saveModuleState(drizzle({ client }) as never, libraryManifest, false);

      await migrate(drizzle({ client }), { migrationsFolder: MIGRATIONS_FOLDER });

      expect(await readModuleStates(client)).toMatchObject({ "job-board": true, library: false, feed: false, perks: false, network: true });
    },
    MIGRATION_HOOK_TIMEOUT_MS,
  );
});
