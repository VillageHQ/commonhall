---
id: restore-tabs
status: building
waits-on: []
touches: ["src/shell/navigation.ts", "src/shell/navigation-rules.ts", "src/shell/navigation-links.tsx", "src/shell/user-menu.tsx", "src/shell/frame.css", "src/app/(app)/intros/page.tsx", "next.config.mjs"]
checks: ["src/shell/navigation.test.ts", "src/shell/navigation-links.test.ts", "src/modules/members/legacy-addresses.test.ts"]
---
# The tabs come back: ten rooms in the menu, five slots and More on the phone

**Direction:** the owner, 9 Dec 2026 (decision page "Commonhall: tabs back and Village search before connecting"):
"Qareen restores the tabs", and on the phone "five tabs plus a More tab". Supersedes the member tab set of
[round 6](../simplify-round6/SPEC.md) (five tabs, the rest behind the avatar menu). The console's six items and five
phone tabs are unchanged.

## What it does now
- **The member menu**, in order: Rooms · Today · Asks · People · Inbox · Intros · Feed · Jobs · Perks · Library.
  Each shows while its module is on: Rooms with voice, Asks with asks, Inbox with messages, Intros with intros,
  Feed, Jobs, Perks and Library with theirs. Today and People always. Directory stays merged into People.
- **The desktop sidebar** lists them all under "Members". The avatar menu has no "More" group for a member any more,
  except inside the store app, whose native bar reads only the bar's links and has no More tab yet.
- **The phone bar** gives the first five a slot of their own (their `tabLabel`: Rooms · Today · Asks · People ·
  Inbox) and, while the menu has more, a **More** tab last (an ellipsis icon, a button). More opens a sheet with one
  row per remaining room, with its count. More lights while one of those rooms is the page shown, and the bar's
  indicator moves onto it. More's own badge adds up the counts it holds, or shows the live dot when Rooms sits there.
  With a module off the next room moves up; with five or fewer rooms there is no More.
- **Intros** has its own page again, `/intros` (the same list the Inbox shows under its Intros filter), and its own
  count: the intro asks waiting for your yes plus those where you are the person asked for. The Inbox count keeps
  adding the waiting asks to unread messages, since its list shows them first. `/intros` no longer redirects to the
  Inbox; `/inbox?show=intros` still works.
- **Which item a page lights:** a room's own pages light it (`/jobs/yours` lights Jobs, `/intros/abc` lights Intros);
  My profile's pages light nothing; a member's profile and Find candidates light People.

## Proof
`reports/`: the ten rooms in the desktop sidebar, the phone bar with More, and the More sheet open.
