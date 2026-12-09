# Go-live: hosted fund copies, real email, pilot fixes

Status: shipped 2026-12-10 (PR #136). Charter: `CHARTER.md`. Proof: `reports/`.

## What it does now
- **One copy per fund on Fly** (Village org `village-332`, region iad): `commonhall-demo` (demo.commonhall.ai, the LOI
  Venture demo, data moved from the PC copy on 9 Dec) and `commonhall-actions` (actions.commonhall.ai, Actions Capital
  pilot: their name, logo, colour #451534, 5 made-up founders, no email sent to Actions). Both use one shared Fly
  Postgres app `commonhall-db` (one database and user per copy, made by `fly postgres attach`). Fly keeps daily volume
  snapshots for 5 days. Deploy configs live outside the repo in `C:/ai/code/.workspace/deploy/commonhall/`
  (`<copy>.fly.toml`); deploy from a clean `git archive` of main with `.ai` and `mobile` added to `.dockerignore`.
- **Email** goes out from noreply@commonhall.ai through Resend (the personal Resend account that verified commonhall.ai,
  free plan, 3,000 emails a month shared with Loopr). Replies come back on Resend's receiving address
  (`RESEND_REPLY_DOMAIN=pixigareiv.resend.app`), one webhook per copy (bounced, complained, received). Fetching a
  received email needs a full-access key (`RESEND_API_KEY` on each copy); a send-only key gives 401.
- **New installs** start with network, intros, asks, directory, weekly email and booking on; Rooms, Feed, Jobs, Perks and
  Library off. Existing installs keep Jobs and Library on (migration 0052). Today's checklist asks members to add a
  booking link.
- **Pilot fixes:** see `.ai/bugs.md` entries of 2026-12-10.

## Undo
Point demo.commonhall.ai back to the PC tunnel (CNAME `2b7d62a9-eda2-46ba-8c7c-fb266313844f.cfargotunnel.com`, proxied),
delete the actions.commonhall.ai record, and stop the Fly apps (stopping ends their bill). Revert PR #136 for the code.
