---
id: restore-tabs
status: approved
approved: 2026-12-09
page: CMTb7QmAFjVuNvdDohQvzA (Telegram topic 75190, "Commonhall: tabs back and Village search before connecting")
---
# The tabs come back (Part A of the plan page approved on 9 Dec 2026)

## Direction (the owner's words)
"Qareen restores the tabs." Every room shows as a tab again on the desktop sidebar and the phone bar:
Rooms · Today · Asks · People · Inbox · Intros · Feed · Jobs · Perks · Library. Rooms stays first. Each shows only
while its module is on. Directory stays merged into People (no second tab).

## The owner's pick on the phone
"Five tabs plus a 'More' tab (recommended) + readable · − one extra tap for Feed, Jobs, Perks, Library, Intros."
The phone bar keeps the five main tabs (Rooms · Today · Asks · People · Inbox) and a "More" tab that opens the rest in
one tap, so nothing hides behind the avatar any more.

## Scope
Part A edits the navigation list and the phone tab bar only (plus the tests that name them). Part B (the Village search)
is its own plan page and pull request.

## Journeys and tests
- Member opens each room: the existing navigation tests extended for the ten tabs, desktop and phone (~10 min).
- A separate checker that did not write the code walks the tabs on a test copy and tries to break them (~30 min).
- Proof: a screenshot of the ten tabs on desktop and of the phone bar with More open.

## Small calls listed on the page
- No shared file with Part B, so the two pull requests merge without conflicts.
