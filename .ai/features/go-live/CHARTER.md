# Charter: CommonHall go-live by Friday 11 Dec 2026

Approved by Absi on decision page CyzmCu_GIlOjk5DWaxI4sA (Telegram topic 104200), 9 Dec 2026.

## Direction
CommonHall is ready for funds by Fri 11 Dec: hosted off Absi's PC, real email, the bugs a pilot fund would notice fixed.
Core (Absi, page A00CrMNj): the network features plus calendar booking; voice rooms, feed, jobs, perks and library start
off on new installs. Out of scope here: the Village search and connection (other thread, topic 75190).

## Decisions
- Hosting: Fly, Village org (village-332), one app per fund, one small shared Postgres. First: demo.commonhall.ai and an
  Actions Capital copy (public name + logo, made-up founders, no email to Actions until Absi says so).
- Email: commonhall.ai added to Village's Google Workspace as a secondary domain (Absi's answer); a free alias
  (hello@commonhall.ai) on an existing account signs up for Resend free; sending + inbound replies on commonhall.ai.
- Deploys: Qareen puts both copies live without asking again. Undo: point demo.commonhall.ai back at the PC copy, stop
  the Fly apps. PC demo kept one week as fallback.

## Work
1. Pilot fixes (one PR each or grouped by area): removed member sees "banned" text; /search/ask 500 while a Village link
   waits; ask details not shown; links in asks not clickable; weekly-email answer page shows no "done"; "Did it help?"
   saves only on second tap; locked member's ask counted in partner report; partner email numbers differ from screen;
   public answer on an ask doesn't notify the asker; one Slack/Discord block stops all of a member's asks posting.
2. Defaults: new installs start with network, intros, asks, booking on; rooms, feed, jobs, perks, library off.
   Welcome checklist nudges members to add a booking link.
3. Hosting on Fly + DNS on Cloudflare for demo.commonhall.ai and the Actions copy.
4. Email: Workspace secondary domain + alias, Resend account, DNS records, keys in each Fly app's secrets.

## Proof and tests
Proof: both addresses open off the PC; an invite arrives in a test inbox; a reply lands in the app; fixed screens.
Tests: existing suites for changed parts (~20 min); an independent agent signs up a test fund, invites a test founder,
answers the weekly email by reply (~45 min). Build ~8 h.
