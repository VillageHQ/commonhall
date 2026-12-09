import { readBranding } from "../branding/branding.ts";
import type { Database } from "../database/client.ts";
import { readDataHome } from "../settings/data-home.ts";

// What a removed member reads when they try to sign in: plain and kind, in the community's own name,
// with whom to write to. Better Auth's own words ("banned … contact support") never reach them.
export async function readRemovedMemberMessage(database: Database) {
  const [{ name }, { contact }] = await Promise.all([readBranding(database), readDataHome(database)]);
  const whom = contact ? `write to ${contact.email}` : "write to the team that invited you";
  return `Your access to ${name} has ended. If you think this is a mistake, ${whom}.`;
}
