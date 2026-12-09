# Roadmap: the merged fund community app

> ⚠ RECONSTRUCTED from code on 2026-11-10 — needs confirmation
> Sources: the merge plan the owner approved, the Commonhall feature inventory (161 features), `git log`, open pull
> requests, `.ai/features/*/CHARTER.md`, and a check of each feature against the code on main (spot-checked by hand).

## How items are ranked
Current priorities (most important first):
1. Finish the merge: every Commonhall feature is done, or dropped on purpose (the parity map below).
2. Fix what the merge builds left behind (the known follow-ups).

Each open item gets these yes/no checks; code adds the points (change a number to change the rule):
- pain: A named user feels this pain today — +1
- severe: The pain blocks the main journey or costs real time or money — +2
- full-fix: The solution removes the pain fully, not partly — +1
- novel: It does something new that current tools can't — +1
- priority: It moves priority 1 / 2 / 3 — +3 / +2 / +1
- moving-part: It adds a new moving part, like a service or a database — −1
- pain-seen: The pain was seen in real use (a bug, a complaint, a log), not only guessed — confidence
- proven: The solution is proven (done before, here or elsewhere), not a guess — confidence
- confidence: all yes ×1 · one no ×0.75 · more ×0.5
- order: waiting on an unfinished item = hidden · each open item waiting on it = +1, at most +2 · touching the files of an open pull request = ranked after it

## Now (in flight)
- Onboarding (approved 17 Nov 2026): [Village connect](features/onboarding-village-connect/SPEC.md) · [fewer controls in view](features/onboarding-settings-fold/SPEC.md) · [guided start](features/onboarding-guided-start/SPEC.md) · [Claude setup](features/onboarding-claude-setup/SPEC.md)
- [ ] Commonhall transplant, area 3, intros: Commonhall's Your intros, tracker, one-step connector answer, public answer links for the connector, the person and the outcome, the opt-out page and every intro email word for word — fh-intros — open pull request — [spec](features/fh-intros/SPEC.md)
- [ ] Commonhall transplant, foundation: Commonhall's look, shared parts and shell (menus, console, phone bars, footers, flash) on every Community screen, and a parts review page — fh-foundation — open pull request — [spec](features/fh-foundation/SPEC.md)
- [ ] Commonhall transplant, Search and asking for an intro: Commonhall's Search (/search), the intro ask as a page (from a search result and from a profile), the guided ask (/ask), My network (/me/network) and the connector's email, on Community's engine — fh-search-ask — open pull request, [PR #52](https://github.com/VillageHQ/commonhall/pull/52) — [spec](features/fh-search-ask/SPEC.md)
- [ ] Commonhall transplant, Set up and the plumbing pages: Commonhall's Set up, Settings, Mail, Village, Import members, Sign-in links, Integrations, Perks and Audit log on Community's engine — fh-setup-plumbing — open pull request — [spec](features/fh-setup-plumbing/SPEC.md)
- [ ] Commonhall transplant, area 6: the console's Home, Partner report, Intro log, Members, Invites, Asks & digest and Job board as Commonhall's, admins see who asked whom — fh-console — open pull request — [spec](features/fh-console/SPEC.md)
- [ ] Commonhall transplant, dark mode: a dark version of Commonhall's look (owner's pick), token layer only, every pair WCAG AA — fh-dark — open pull request — [spec](features/fh-dark/SPEC.md)
- [ ] Commonhall transplant, area 8: sign-in by emailed link first, one-button invites, the two welcome steps and every public page in Commonhall's card — fh-public-signin — open pull request — [spec](features/fh-public-signin/SPEC.md)
- [ ] Commonhall transplant, area 4: Directory, a member's profile, My profile (edit one field at a time), Your data and Email settings on Commonhall's screens and paths, with past roles, the community's default for messages and the real "Delete my account" — fh-directory-profile — open pull request — [spec](features/fh-directory-profile/SPEC.md)
- [ ] Commonhall transplant, area 5: Inbox, Jobs and Perks on Commonhall's screens, addresses and email words — fh-inbox-jobs-perks — open pull request — [spec](features/fh-inbox-jobs-perks/SPEC.md)
- [ ] Commonhall transplant, area 1: Today and Asks & updates in Commonhall's screens, a page for each ask, Is this right?, Commonhall's emails — fh-today-asks — open pull request — [spec](features/fh-today-asks/SPEC.md)
- [ ] Fix build after the parity audit: the feed opens from the menu and starts on, RIGHT / HIDE / FIX in the weekly email, the link page says what was done, "Hiring" on a founder's card, prices and a sign-up form on the website — fix-feed-digest-site — open pull request — [spec](features/fix-feed-digest-site/SPEC.md)
- [ ] Commonhall transplant, follow-up after the owner's review: the emailed invite link confirms the address, the job board starts on, and round 4's small gaps — fh-followup — open pull request — [spec](features/fh-followup/SPEC.md)
- [ ] Announcements from the fund team: an email to everyone, founders, mentors and experts, or one cohort with fill-in fields, a preview and a test, and a pinned post in the feed — announcements — open pull request — [spec](features/announcements/SPEC.md)
- [ ] Commonhall transplant, round 4: the whole app checked beside Commonhall at both widths, the fix pass and the owner's review pairs — fh-final-pass — open pull request — [spec](features/fh-final-pass/SPEC.md)
- [ ] Mentors, experts, advisors and entrepreneurs in residence: a community role set by admins, each member's booking link with who sees it, "Experts and mentors" in the directory, "Book a call", and calls counted for admins — mentors-calls — open pull request — [spec](features/mentors-calls/SPEC.md)
- [ ] Round 4, find candidates: "Find candidates" on a job searches the network for the role and offers a prefilled hiring request — find-candidates — open pull request — [spec](features/find-candidates/SPEC.md)
- [ ] Round 4, the tour's new steps: book a call with a mentor, find candidates for a job, the team's announcement, and the admin home with intros and calls counted — tour-new-steps — open pull request #88 — [spec](features/tour-new-steps/SPEC.md) · [notes](features/tour-new-steps/NOTES.md)
- [ ] A Village check through Village's own API (keys, group, each member), the member's own status on Meet, a sent-email list with the do-not-send list, and no Vercel button on the website for now — village-check — open pull request — [spec](features/village-check/SPEC.md)
- [ ] The small known bugs: sign-in keeps the typed email, switched-off pages answer 404, Today's "Check your card", Perks from the menu, Slack /ask follow-up, hyphenated words in matching, cohort on a single invite, long fund names on phones — fix-small — open pull request — [charter](features/fix-small/CHARTER.md)
- [x] Intro fixes from the final check: empty "no" note, the yes on a forwarded link, reminders for quiet intros, a connector who said no, the "no thanks" page — fix-intros — merged, [PR #27](https://github.com/VillageHQ/commonhall/pull/27)
- [x] Running-the-app fixes from the final check: timed jobs on every host, a Village-down notice, one job source per careers link — fix-ops — merged, [PR #29](https://github.com/VillageHQ/commonhall/pull/29) · [spec](features/fix-ops/SPEC.md)
- [ ] An admin home that leads with this quarter's intros, then what needs the admin — admin-home — open pull request, [PR #32](https://github.com/VillageHQ/commonhall/pull/32) — [spec](features/admin-home/SPEC.md)
- [ ] A new admin lands on setup until it is done; the stuck-intros line says it counts older asks — admin-firstrun — open pull request, [PR #33](https://github.com/VillageHQ/commonhall/pull/33) — [spec](features/admin-firstrun/SPEC.md)
- [ ] Parity fixes, accounts and privacy: a forwarded invite tells its owner, fill-in consent starts off, paused connectors leave search, expired invites listed, intro email switches, no sign-in lockout by strangers — fix-accounts-privacy — open pull request — [spec](features/fix-accounts-privacy/SPEC.md)

- [ ] Parity fixes: credit in partner reports, no-answer counts, Village alerts and credit view, a member answering as the person asked for, asking word helpers, faces — fix-intros-reports — open pull request — [spec](features/fix-intros-reports/SPEC.md)
- [ ] Fixes from the Fly host test: HSTS on https, no overlapping queries in timed jobs, Deploy on Fly.io and a warning without CLIENT_IP_HEADER, revoked invites listed with Resend — fix-host-findings — open pull request, [PR #58](https://github.com/VillageHQ/commonhall/pull/58) — [spec](features/fix-host-findings/SPEC.md)
- [ ] Fix build, the small leftovers: cohort on Admin › Invites, Hiring follows who linked the jobs, one feed note and a Feed tab, intro page words and dates, "revoked" wording, the website plan above 2,000 members — fix-cleanup — open pull request, [PR #59](https://github.com/VillageHQ/commonhall/pull/59) — [spec](features/fix-cleanup/SPEC.md)
- [ ] Fix build: no server error on My network, and the README says the Sync network button needs the LinkedIn link first — fix-network-page — open pull request — [spec](features/fix-network-page/SPEC.md)
- [ ] Installer fixes from the real-machine test: the real cause of a failed build, a safe memory step, the setup token until setup is done, DNS advice behind NAT and several server addresses, a working resolver for the build, a plain warning before a long build — fix-installer — open pull request — [spec](features/fix-installer/SPEC.md)
- [ ] Asks board tabs (Open, Mine, Answered, Closed), search over every ask and answer, admin pin, reopen, and an Admin › Asks page — asks-tools — open pull request, [PR #39](https://github.com/VillageHQ/commonhall/pull/39) — [charter](features/asks-tools/CHARTER.md) · [spec](features/asks-board-tools/SPEC.md)

- [ ] Landing page v2: paper and ink, light and dark, blueprint hero with real faces, comparison and pricing — common-hall-v2 — open pull request — [spec](features/common-hall-v2/SPEC.md)
- [ ] Landing page round 3: the ten rooms back as section 2, five screens on tabs that advance as the page scrolls, the comparison as title cards, fewer words — landing-v3 — open pull request — [notes](features/landing-v3/NOTES.md)
- [ ] Landing page round 4: a live tour of the app's own screens (search, intro, community ask, directory, admin home) that plays by itself, centred when pinned, and the features in four groups with no status tags — landing-tour — open pull request — [spec](features/landing-tour/SPEC.md) · [notes](features/landing-tour/NOTES.md)
- [ ] Landing page round 5: tour steps for the AI library and its leaderboard, a live voice room and the Alerts settings (11 steps); the features gain voice rooms, phone alerts, the phone app and a fifth group, AI across the portfolio — landing-tour (part landing-round5) — open pull request — [spec](features/landing-tour/SPEC.md) · [notes](features/landing-tour/NOTES.md)
- [ ] The app on the landing page's look: paper white and black, Newsreader headlines, the door-gap icon, the name Commonhall — app-kit — open pull request — [spec](features/app-kit/SPEC.md)
- [x] (superseded by v2) The landing page becomes Commonhall by Village: the blueprint drawing set (design v15), founders walking between rooms, Schedule call and GitHub, the sign-up form kept — common-hall-site — open pull request — [spec](features/common-hall-site/SPEC.md)

## Next (queued)
- [ ] RIGHT / HIDE / FIX for filled-in lines in the weekly email, and a jobs card on Today (Today's "Check your card" now fills: fix-small) — parity — [spec](features/profile-confirm-lines/SPEC.md)
- [ ] Intros from a profile without Village, and "Who <name> can introduce you to" — intros-no-village — open pull request, [PR #40](https://github.com/VillageHQ/commonhall/pull/40) — [charter](features/intros-no-village/CHARTER.md) · [spec](features/intros-from-profile/SPEC.md)
- [ ] The finer intro rules: the admin's outcome day, an event history (7 days per step and the connector on the joining email: fh-intros) — parity — [spec](features/intros-from-profile/SPEC.md)
- [x] Reply by email for messages, intro threads and asks — parity — [spec](features/reply-by-email/SPEC.md)

### From the final check of the merged app (2026-11-10), not covered by another part
- [ ] On a phone, Intros moves onto the bottom bar (Home · Meet · Intros · Messages · More; Members and Asks under More) — the owner's pick, 5 of the simulated buyers named it — phone-bar — open pull request — [charter](features/phone-bar/CHARTER.md)
- [x] A forwarded invite lets the wrong person in until an admin checks, and their messages stay after the lock: hold new members back until their email is confirmed — owner's call: keep (today's way stays, no invite lock)
- [ ] The connector's "email them for me" option hides after the first view, and comes back only behind "Make a new link"
- [x] The weekly email's answer page shows no "done" after an answer is saved — already fixed (2026-11-12), test added in go-live pilot-fixes
- [x] "Did it help?" saves only after a second tap, so a member who taps "Yes" and leaves counts as not answered — go-live pilot-fixes (Today still doesn't ask it)
- [ ] One block stops all of that member's asks from posting to Slack or Discord, and nobody is told — a product decision (privacy rule); one failed post no longer stops the rest (go-live pilot-fixes)
- [ ] With no email set up, a forgotten password means removing and re-inviting the member
- [x] A public answer on an ask doesn't notify the asker (only offers do) — go-live pilot-fixes
- [x] A locked member's ask still counts in the partner report's asks by need — go-live pilot-fixes
- [ ] Reporting the note on an already-declined intro answers 404
- [x] A removed member sees "You have been banned from this application. Please contact support" — go-live pilot-fixes
- [ ] Text slips: the "Invite someone" link on Admin → Members goes nowhere; "sam's network"; "help with investor"; two different member counts in the welcome steps; "Continue to the feed" with the feed off; a double footer; "Logistics's jobs" — the "Invite someone" link works since PR #32 (checked in the running app on 2026-11-10: it opens the "Invite someone" form; [proof](features/admin-firstrun/reports/invite-button-1280.png))

## Round 5 (proposed 19 Nov 2026): AI across the portfolio, mentors, events, mobile, voice
From the owner's ask on 19 Nov 2026 and two research reports (market and tech options). Waves are the proposed order;
the owner picks the first wave on the decision page. Goal matching stays an idea ([spec](features/goal-matching/SPEC.md)).
### Wave 1 (start first, built side by side)
- [ ] Portfolio AI library: share skills, agents, prompts and MCP setups across the portfolio — ai-library — size M — open pull request — [spec](features/ai-library/SPEC.md)
- [ ] Mentors portal: mentor home, requests, call limits, and "was the call useful?" — mentors-portal — size M — [spec](features/mentors-portal/SPEC.md)
- [ ] Events and schedules: fund events with RSVP, calendar feeds and reminders — events-schedules — size M — [spec](features/events-schedules/SPEC.md)
- [x] The Commonhall store app (iOS and Android): join a community, sign in by a 6-digit code, the portal in the app, native alerts, voice rooms that play with the screen locked; on TestFlight (internal) and as an Android test APK — mobile-app — size L — [spec](features/mobile-app/SPEC.md) · [notes](features/mobile-app/NOTES.md) · [PR #96](https://github.com/VillageHQ/commonhall/pull/96)
- [x] Alerts on the phone and the installable web app: notify(), Settings › Alerts, quiet hours, mutes, the install card — notifications — size S — [spec](features/notifications/SPEC.md) · [notes](features/notifications/NOTES.md) · [PR #93](https://github.com/VillageHQ/commonhall/pull/93)
### Wave 2
- [ ] Portfolio MCP server: use Commonhall from a founder's Claude or ChatGPT — portfolio-mcp — size S — [spec](features/portfolio-mcp/SPEC.md)
- [ ] "Ask the portfolio": an AI that answers from the portfolio's shared playbooks — ask-the-portfolio — size M — [spec](features/ask-the-portfolio/SPEC.md)
- [ ] AI stack census: which AI tools portfolio companies tried, kept or dropped — ai-stack-census — size S — [spec](features/ai-stack-census/SPEC.md)
- [x] Voice rooms: live and scheduled audio rooms like Clubhouse, "I'm available to talk" and reminders alert members' phones, never recorded (the owner's answer) — voice-sessions — size L — [spec](features/voice-sessions/SPEC.md) · [notes](features/voice-sessions/NOTES.md) · [PR #92](https://github.com/VillageHQ/commonhall/pull/92) · [PR #94](https://github.com/VillageHQ/commonhall/pull/94) (alerts) · "I'm available" in chat (part chat-available)
### Wave 3
- [ ] AI vendor trust exchange: security reviews of AI vendors done once, reused by all — ai-vendor-trust — size M — [spec](features/ai-vendor-trust/SPEC.md)
- [ ] AI credits and procurement desk — ai-credits-desk — size S — [spec](features/ai-credits-desk/SPEC.md)
- [ ] AI governance kit and adoption scorecard — ai-governance-kit — size S — [spec](features/ai-governance-kit/SPEC.md)
- [ ] AI incident and failure log — ai-failure-log — size S — [spec](features/ai-failure-log/SPEC.md)
- [ ] Store app (iOS and Android) for funds that ask — store-app — size L — [spec](features/store-app/SPEC.md)
### Open bugs to fix along the way
- [ ] `/search/ask` answers 500 when the member's Village link waits for approval; an ask's details are saved but never shown; links in an ask's line are not clickable; the landing page's Schedule call buttons print white on white; commonhall.ai answers unknown paths with an empty 404 — see `.ai/bugs.md`

## The tabs come back (9 Dec 2026)
The owner's pick on 9 Dec 2026 for the LOI Venture demo: every room as a tab again, five slots and a More tab on the phone.
- [ ] The tabs come back: Rooms · Today · Asks · People · Inbox · Intros · Feed · Jobs · Perks · Library in the sidebar, the phone bar's More tab, Intros on its own page — restore-tabs — size S — [charter](features/restore-tabs/CHARTER.md) · [spec](features/restore-tabs/SPEC.md)

## Round 6 (20 Nov 2026): a much simpler app, Rooms first
From the owner's ask on 20 Nov 2026: fewer tabs, Rooms as the main thing people join, far less text, plus notify-others
for rooms and member-set quiet times. The study and plan: [study](features/simplify-round6/STUDY.md) · [spec](features/simplify-round6/SPEC.md).
- [ ] Part 0, shared contracts: live-room reads, the alert log for checking, the redirect pattern — simplify-round6 — size S — [spec](features/simplify-round6/SPEC.md)
- [ ] Part 1, shell and tabs: Rooms · Today · Asks · People · Inbox, the avatar menu, People merges Search and Directory, intros in Inbox — simplify-round6 — size M — [spec](features/simplify-round6/SPEC.md)
- [ ] Part 2, member screens: text and layout cuts (Today, Asks, intros, profiles, settings, Jobs, Perks, Library) — simplify-round6 — size M — [spec](features/simplify-round6/SPEC.md)
- [ ] Part 3, Rooms: notify others when you start or join a room, follows, the Rooms and room screen cuts, "I'm available" retired — room-join-notify — size M — [spec](features/room-join-notify/SPEC.md)
- [ ] Part 4, alerts schedule: several quiet times, presets, pause, let direct alerts through — notify-schedule — size S — [spec](features/notify-schedule/SPEC.md)
- [ ] Part 5, admin console: Home "This week", Asks & intros, Members, Announce, one Set up — simplify-round6 — size M — [spec](features/simplify-round6/SPEC.md)
- [ ] Fix pass and re-study: the parts' open items, then the 12 personas again on the new app — simplify-fixpass — size S — [spec](features/simplify-fixpass/SPEC.md) · [re-study](features/simplify-round6/RESTUDY.md)
- [ ] Room hand-off fix (store app): the web room page says you left and offers Join again after Leave in the app; the app hides "Tell people" when you already told people — room-handoff — size S — open pull request — [spec](features/room-handoff/SPEC.md) · needs a new TestFlight build
### Follow-ups from the round-6 study (no spec yet)
- [ ] Nudge buttons for admins: who could help on an ask, nudge a stuck connector
- [ ] A partner introduces two people directly, without spending their own asks
- [ ] Rooms: attendance for admins and hosts, recurring rooms, a share link
- [ ] Usage next to each feature switch
- [ ] An admin-set default for quiet times
- [ ] Check: Asks' "20 hours median time to first help" against the Partner report's "24 hours"; admin Home's "no email sent yet" against Invites' "Sent 18 Nov"
### Follow-ups from the round-6 re-study (no spec yet; [re-study](features/simplify-round6/RESTUDY.md))
- [ ] Ask for an intro: pick from who the connector knows instead of typing a name, role and company blind; say "through Ada"
- [ ] One switch for "members can ask me for intros" (My network and Privacy each have one)
- [ ] Room alerts by topic or host, not all rooms or none
- [ ] Jobs: no "Apply" on your own company's jobs; say what "Find candidates" does
- [ ] Rooms page back under its 50-word target (66 on the capture's four cards); the bell says "Alerts on" while the browser blocks them
- [ ] Admin Home's "Next setup step" agrees with the launch checklist; the Report has a title on a phone
- [ ] Inbox on a phone: the intro row shows its whole line ("Marcus Webb asks you for an …"); Library shows upvotes one way

## Round 7 (20 Nov 2026): a smooth phone app, instant rooms, less choice
From the owner's test of TestFlight build 3: the app isn't smooth (bounce, taps that wait), Start a room should start at
once and tell everyone, and the app should ask for fewer decisions. The evidence: [diagnosis](features/smooth-app/DIAGNOSIS.md) ·
[options](features/smooth-app/OPTIONS.md) · [audit](features/less-choice/AUDIT.md). Forks go to the council before the build.
- [ ] Smooth app: instant tab taps (page outlines, the tab lights on press), the app's web view without bounce or pull-to-refresh, one header; a native tab bar only if a phone still lags — smooth-app — size M — [spec](features/smooth-app/SPEC.md) · [notes](features/smooth-app/NOTES.md) (parts 0–C built; D waits for the TestFlight 4 test)
- [ ] Start a room in one tap, alerting everyone; one Room alerts switch, quiet times, pause and per-person mute for receiving; Tell people, audiences, Follow and Invite only removed — room-start-instant — size M — [spec](features/room-start-instant/SPEC.md)
- [ ] Defaults instead of choices: asks and intros in one tap, Today and People lead with what waits, settings in one place, the admin's first hour, shorter share and job forms; then the 12 personas again — less-choice — size M — [spec](features/less-choice/SPEC.md)
  - [ ] Part 1: asks and intros decided in one tap — choice-asks — open pull request — [spec](features/choice-asks/SPEC.md)
  - [ ] Part 2, Today and People lead with what waits (pull request open) — choice-today — [notes](features/choice-today/NOTES.md)
  - [ ] Part 3, member settings in one place — choice-settings — open pull request [#112](https://github.com/VillageHQ/commonhall/pull/112) — [spec](features/choice-settings/SPEC.md) · [notes](features/choice-settings/NOTES.md)
  - [ ] Part 5, sharing and posting forms (pull request open) — choice-forms — [spec](features/choice-forms/SPEC.md) · [notes](features/choice-forms/NOTES.md)
  - [ ] The last fixes and the 12 personas again (pull request open) — round7-final — [charter](features/round7-final/CHARTER.md) · [notes](features/round7-final/NOTES.md)
  - [ ] Two room fixes: a reload after leaving keeps "You left the room." in the store app; room cards count only who is in now (pull request open) — room-polish — [spec](features/room-polish/SPEC.md) · [notes](features/room-polish/NOTES.md)
### Follow-ups from the round-7 audit (no spec yet; [audit](features/less-choice/AUDIT.md))
- [ ] One Notifications page for Alerts and Email (one row per event, push and email side by side, quiet hours for both)
- [ ] A limit a member sets on intro asks received per week, with this week's count
- [ ] The partner email's breakdown and top connectors match the report screen
- [ ] A lighter first load for the store app (~970 KB of JavaScript per launch today)
### Follow-ups from the round-7 re-study (no spec yet; [re-study](features/less-choice/RESTUDY.md))
- [ ] The ask's target: open "Name who you're trying to reach" prefilled from the sentence, and let it be added after posting
- [ ] Warn before posting an ask like one already answered ("You asked this on 8 Nov: Priya knows Alex Kim")
- [ ] Find candidates matches the job's role and place, and says "nobody in reach yet" when nothing fits
- [ ] The connector sees "What <person> will read" and can trim the asker's note before it goes on
- [ ] A booking link lists the member under Mentors and experts (or offers "List me as a mentor")
- [ ] The weekly email gets "New in the library this week"
- [ ] A partner (or any member) can introduce two members from a profile or an ask, with a yes from both
- [ ] A one-tap room's alert waits for the name (about 20 s, or until Rename is saved)
- [ ] A room that can't connect: plain words, Try again, and End room for the host
- [ ] In the store app, Back to a room page you left opens the room again (only a reload keeps "You left the room."); found by room-polish's check
- [ ] In the store app, the Rooms tab reads again right after you leave a room from the mini bar (today it waits for its 15 s poll and says "1 in" until then); found by empty-room's check
- [ ] An empty room ends by itself after a minute; Leave stops counting the leaver at once — empty-room — [spec](features/empty-room/SPEC.md) (pull request open)
- [ ] Network search: leave members out of "in reach", and put the offer under the search box on a phone
- [ ] The avatar menu: fewer items (Library easier to reach, Jobs and Our jobs not side by side)
- [ ] A hiring request shows its job, and closes when the job is removed
- [ ] The partner report leads with a verdict and the change since last quarter; its numbers agree with the log
- [ ] One Perks switch (Features), shown on or off on Set up
- [ ] The weekly email's time zone starts from the browser's and offers a list
- [ ] Guided start disappears once its steps are done, and its consent default is the recommended answer

## Round 8 (23 Nov 2026): the app on a par with the apps people use
From the owner's test of store build 4: the Inbox, the tab bar and switching tabs, posting an ask, People search, Today
and Rooms, on the phone and the web, measured against 75 reference screens. The evidence:
[benchmark](features/ui-polish/BENCHMARK.md). Forks go to the council before the build.
- [ ] One look across the app: a foundation part, then the frame, Inbox, Asks and Today, People and profiles, and Rooms side by side; then store build 5 — ui-polish — size about a day — [spec](features/ui-polish/SPEC.md) (benchmark and spec, pull request open)

## Later (someday / deferred)
- [ ] Admin console: member-view switch, mail page lists, Village test connection, the mail setup step (the home and the asks page are built) — parity — [spec](features/admin-console/SPEC.md)
- [ ] Search and Village fallbacks: member-profile search, search cache, city filter, Village cancel on disconnect — parity — [spec](features/search-without-village/SPEC.md)
- [ ] The two welcome questions — parity — [spec](features/welcome-questions/SPEC.md)
- [ ] Invites when email is off: mailto and "Copy all links" — parity — [spec](features/invite-fallbacks/SPEC.md)
- [ ] Hosting and data settings: region and data-protection contact (built; the agreement link is still open) — parity — [spec](features/hosting-data-settings/SPEC.md)
- [x] Managed-plan sign-up on the website — parity — [spec](features/site-signup/SPEC.md) (live on commonhall.ai, 2026-11-18, [commonhall-ai-live](features/commonhall-ai-live/NOTES.md); the reply email to the visitor is still open)
- [x] 2026-11-17 — Rename the product and the repository to Commonhall (VillageHQ/commonhall, package, image, app, landing page, docs, memory) — commonhall-rename
- [ ] Landing page: named customers and references once there are real ones
- [ ] SOC 2 and SSO (then the landing page may say so)
- [ ] Import tools: Hivebrite, Affinity, Slack
- [ ] Hires and deals counted in the admin home (the landing page says "coming")
- [ ] An EU hosting statement for the managed plan (the page says "ask us about EU hosting")
- Gaps neither product had (merge plan): Google/Microsoft sign-in and SSO, groups inside one community, CRM export, events, other languages.

## Done
- [x] 2026-11-17 — The console checklist says only what is true: the look needs a logo, invites say how many were emailed — [spec](features/checklist-honest/SPEC.md)
- [x] 2026-11-17 — A careers link with no job board offers "Add the jobs by hand instead" — [spec](features/jobs-by-hand-fallback/SPEC.md)
- [x] 2026-11-17 — An email Resend refuses is given up at once, not retried for 4 hours — [spec](features/outbox-permanent-fail/SPEC.md)
- [x] 2026-11-17 — Sign-in links list one import A–Z, so the admin can copy them down the list — [spec](features/signin-links-order/SPEC.md)
- [x] 2026-11-17 — An uploaded logo on the dark tile shows again (was an empty black square) — [charter](features/logo-dark-tile/CHARTER.md)
- [x] 2026-11-17 — Pages no longer crash (500) on a server bound to 127.0.0.1 behind an https tunnel (self-call-http) — [notes](features/self-call-http/NOTES.md)
- [x] 2026-11-11 — Jobs on member cards, profiles, the directory (Hiring chip and filter) and Today — [spec](features/jobs-on-cards/SPEC.md)
- [x] 2026-11-10 — The demo shows the job board and perks, with made-up jobs and deals — [spec](features/demo-jobs-perks/SPEC.md)
- [x] 2026-11-10 — The merged look: serif headings, flat sheets, fund name only, one way to ask — [PR #26](https://github.com/VillageHQ/commonhall/pull/26) · [spec](features/look-theme/SPEC.md)
- [x] 2026-11-10 — Demo mode for sales: a made-up community, one-click demo sign-in, nightly reset — [PR #25](https://github.com/VillageHQ/commonhall/pull/25) · [spec](features/demo-mode/SPEC.md)
- [x] 2026-11-10 — Project notes: vision, personas, journeys, this roadmap and the parity map — [PR #24](https://github.com/VillageHQ/commonhall/pull/24) · [spec](features/project-notes/SPEC.md)
- [x] 2026-11-10 — One marketing website, "Commonhall by Village", in `site/` — [PR #23](https://github.com/VillageHQ/commonhall/pull/23)
- [x] 2026-11-10 — Two preview bugs: helpers emailed but missing from Today, and matching on common words — [PR #22](https://github.com/VillageHQ/commonhall/pull/22)
- [x] 2026-11-10 — The Your data page: export, real delete, privacy switches, the required "accept intro asks" question — [PR #20](https://github.com/VillageHQ/commonhall/pull/20)
- [x] 2026-11-10 — Directory filters, intro reminder, email setup check, Village settings and four follow-ups — [PR #19](https://github.com/VillageHQ/commonhall/pull/19)
- [x] 2026-11-10 — Job board: hiring tools, hourly pull, public board and website widget — [PR #21](https://github.com/VillageHQ/commonhall/pull/21)
- [x] 2026-11-10 — Slack and Discord posts, Slack /ask, Perks — [PR #18](https://github.com/VillageHQ/commonhall/pull/18)
- [x] 2026-11-09 — Today home and the weekly email — [PR #17](https://github.com/VillageHQ/commonhall/pull/17)
- [x] 2026-11-09 — Profile fill-in, monthly credit cap, asks from empty searches — [PR #16](https://github.com/VillageHQ/commonhall/pull/16)
- [x] 2026-11-09 — Asks that reach the members who can help — [PR #15](https://github.com/VillageHQ/commonhall/pull/15)
- [x] 2026-11-09 — Partner report — [PR #14](https://github.com/VillageHQ/commonhall/pull/14)
- [x] 2026-11-09 — Reliable email and safe timed jobs — [PR #13](https://github.com/VillageHQ/commonhall/pull/13)
- [x] 2026-11-09 — Sign in by emailed link, invites from a list or CSV — [PR #12](https://github.com/VillageHQ/commonhall/pull/12)
- [x] 2026-11-09 — Licence switched to AGPL-3.0 — [PR #11](https://github.com/VillageHQ/commonhall/pull/11)
- [x] 2026-11-09 — Double opt-in intros with outcomes — [PR #10](https://github.com/VillageHQ/commonhall/pull/10)
- [x] Before the merge — Village SDK, Asks board, sealed Village secret, module switches, VPS installer, architecture, landing page — PRs #1–#7, #9

## Commonhall parity map
Every Commonhall feature, once, in the order of the Commonhall inventory. **done** = on main (with what ships it;
"Community" = Community had it before the merge) · **dropped** = not carried over on purpose (the merge plan's
reason, or the owner's later brief where it says so) · **open** = not on main yet (with its spec or build). Checked against the code on main on 2026-11-10.

### Marketing site
- **done** · One-page marketing site — `site/`, "Commonhall by Village" (PR #23), now "Commonhall by Village" ([common-hall-site](features/common-hall-site/SPEC.md))
- **dropped** · Animated phone replay — GSAP is not open source (merge plan revision 8). Motion came back on the Commonhall page (2026-11-13) as the page's own script, no library — [common-hall-site](features/common-hall-site/SPEC.md)
- **dropped** · Pricing table — the owner's one-site brief (no prices on the page) overrides the merge plan, which kept pricing
- **done 2026-11-18** · Sign-up form — [site-signup](features/site-signup/SPEC.md)
- **open** · Confirmation email — [site-signup](features/site-signup/SPEC.md)
- **done 2026-11-18** (robot field + 5 an hour per visitor) · Anti-abuse — [site-signup](features/site-signup/SPEC.md)
- **partly 2026-11-18** (one wrangler command, `deploy/cloudflare/README.md`) · CSV export of sign-ups — [site-signup](features/site-signup/SPEC.md)
- **done 2026-11-18** (nosniff, frame-ancestors, referrer policy in `site/_headers`) · Security headers — a self-only CSP in `site/index.html` (Community); no nosniff or frame-ancestors, which need a server: [site-signup](features/site-signup/SPEC.md)
- **dropped** · Health check — `site/` is static with no server; the app has `/api/health` (Community)

### Setup, install and first-run admin
- **done** · `install.sh` one-command installer — `install.sh`, `deploy/vps/` (Community)
- **done** · Docker — `docker-compose.yml`, `deploy/vps/` (Community)
- **done** · Manual run — `src/platform/database/migrate-on-boot.ts` (Community)
- **dropped** · First admin from env — Community's setup token and admin recovery replace it (merge plan)
- **dropped** · Fresh admin link CLI — Community's setup token and admin recovery replace it (merge plan)
- **open** · Launch checklist — `src/shell/admin-setup-steps.ts` ends on the first partner report (PR #14); the mail step is missing: [admin-console](features/admin-console/SPEC.md)
- **done** · "Set up" hub — folded into admin Settings, as the merge plan says
- **open** · Settings — name, logo, accent (Community); region, data-protection email, message default: [hosting-data-settings](features/hosting-data-settings/SPEC.md)
- **dropped** · Mail-off fallback ("Sign-in links") — merge plan: no admin "copy sign-in links" page, ever
- **done** · Config via env or `.env` — `.env.example`, `src/platform/environment.ts` (Community)

### Auth and accounts
- **done** · Magic-link sign-in — `src/platform/auth/`, `/sign-in/link` (PR #12)
- **done** · Invite-only access — `/sign-up` is invite-only (Community)
- **done** · Invites — `src/modules/members/service-bulk-invites.ts`, 14-day single-use links (PR #12, Community)
- **open** · "Send from your email" invites — one "Copy link" per invite only: [invite-fallbacks](features/invite-fallbacks/SPEC.md)
- **done** · Sessions — Better Auth, `src/platform/auth/session.ts` (Community)
- **done** · Sign out — `src/platform/auth/sign-out.ts` (Community)
- **done** · Roles — `src/platform/auth/roles.ts`, admin role in Manage (Community)
- **done** · Demo login — one-click demo sign-in (PR #25)
- **done** · Passwords / OAuth / SSO / 2FA / recovery — password, reset and admin recovery (Community); OAuth, SSO and 2FA are on the "gaps neither product had" list

### Member onboarding and profile
- **open** · Welcome step 1 — card fields are all optional: [welcome-questions](features/welcome-questions/SPEC.md)
- **done** · Welcome step 2: privacy — the lookup question (PR #16), the share-network step (Community), hide me and the required "accept intro asks" (PR #20)
- **done** · Profile fields — `src/modules/members/schema.ts` (stage, sector, cohort, can help with…), own words win (PR #16, PR #19)
- **done** · Inline field edit — a form on Your card (Community), not in place
- **done** · Source labels — filled-in label and date on the profile (PR #16)
- **done** · Hide Village lines — `/api/profile/fill-in`, hides survive refreshes (PR #16)
- **open** · Confirm Village facts on Today — "Check your card" lists this week's filled-in lines with a link to fix or hide them (fix-small); no one-tap Right / Hide / Fix: [profile-confirm-lines](features/profile-confirm-lines/SPEC.md)
- **done** · Faces and company logos — the fill-in saved them since PR #16 but only the directory and profile showed the face; now every member screen shows the face, a logo sits before the company (only while it is the company Village found), and outside people in search and paths have pictures: [faces-logos](features/faces-logos/SPEC.md)
- **done** · Demo portraits — the demo's drawn faces are now realistic portraits of people who do not exist (generated, licence and source per file in the credits), and the plainest company marks are redrawn: [demo-portraits](features/demo-portraits/SPEC.md)
- **done** · Our jobs on My profile — `/jobs/yours` (PR #21)
- **done** · Photo upload — `/api/profile/avatar` (Community)

### Directory
- **done** · Member directory — `/members` (Community)
- **open** · Search and filters — stage, sector, cohort, freshness (PR #19); no city filter: [search-without-village](features/search-without-village/SPEC.md)
- **done** · Member profile page — Message, "Ask <name> for an intro" and, with Village on, "Who <name> can introduce you to" (intros-no-village)
- **done** · Visibility — emails stay hidden (Community); hide from the directory (PR #20)
- **done** · Jobs link — a Jobs entry in the navigation (PR #21) instead of a directory link

### Village integration
- **done** · Village client (the only HTTP seam) — `src/platform/village/client.ts` over `@villagehq/sdk` (PR #9)
- **done** · Admin › Village: keys — sealed secret (Community, PR #6)
- **open** · Admin › Village: settings — monthly cap (PR #16), scope, introducers, service email (PR #19); embed modes dropped (popup only, merge plan); data region and agreement link: [hosting-data-settings](features/hosting-data-settings/SPEC.md)
- **open** · Test connection — keys are checked on save, no test button: [admin-console](features/admin-console/SPEC.md)
- **done** · Profile fill-in (enrichment) — `src/modules/network/service-fill-in.ts`, nightly, consent-gated (PR #16)
- **done** · Connect my network — `/api/network/sync-token` (Community)
- **done** · Pooling consent through a Village Group — `/api/network/consent` (Community)
- **dropped** · Search before connecting — live Village refuses an unsynced search identity (real test, 2026-11-16): [search-first](features/search-first/SPEC.md)
- **building** · Search needs your own connected Village — profiles and a connect prompt before; Everywhere keeps its paths; the sharing count includes you: [search-connect-only](features/search-connect-only/SPEC.md)
- **open** · Disconnect — leaves the group, no Village user cancel: [search-without-village](features/search-without-village/SPEC.md)
- **open** · Warm-path search — paths, "You already know" (Community, PR #19); no 10-minute search cache: [search-without-village](features/search-without-village/SPEC.md)
- **open** · No key / no path fallbacks — "Ask the community" (PR #16); no member-profile search: [search-without-village](features/search-without-village/SPEC.md)
- **done** · Credit ledger and caps — `src/platform/village/credit-ledger.ts`, 80% and 100% emails (PR #16, Community)
- **done** · Nudge — `src/modules/network/service-nudge.ts`, once per 30 days (PR #16)
- **dropped** · "Intros via Village" — dead Commonhall client code (merge plan)

### Intros
- **done** · Ask for an intro from a profile, with or without Village (intros-no-village)
- **done** · One-step ask from search — path picture and one ask dialog (Community, PR #10)
- **dropped** · Guided ask (`/ask`) — merge plan: four ways to ask become one ask path
- **open** · Connector step — decline kinds and the target's email (PR #10); no YES/NO reply by email: [reply-by-email](features/reply-by-email/SPEC.md)
- **done** · Target step — `email-target.ts`, the public page, the day-4 reminder (PR #10, PR #19)
- **done** · Target opt-out — "stop all asks", `opt-out.ts` (PR #10)
- **open** · Introduced email — to the asker and the person asked only, no reply-into-thread: [intros-from-profile](features/intros-from-profile/SPEC.md)
- **open** · Expiry — 14 days for the whole intro, at least 7 for the person asked, not 7 per step: [intros-from-profile](features/intros-from-profile/SPEC.md)
- **done** · Kind declines — `REQUESTER_STATES` (PR #10)
- **done** · Withdraw — the allowance comes back (PR #10, PR #15)
- **open** · Outcome question — at 14 days with a reminder (PR #10); the admin can't set the day: [intros-from-profile](features/intros-from-profile/SPEC.md)
- **open** · Intros page / tracker — `/intros`, `/intros/<id>`; no event history: [intros-from-profile](features/intros-from-profile/SPEC.md)
- **done** · Weekly ask allowance — default 5 in `src/modules/asks/contract.ts`, enforced in `src/shell/ask-helpers.ts` (PR #15)
- **done** · Connector weekly cap / open-ask cap — `CONNECTOR_WEEKLY_CAP = 10` in `src/modules/intros/service.ts` (PR #15)

### Asks and updates
- **done** · Post an ask or an update — `ask` and `update` kinds (Community, PR #15)
- **done** · Helper routing (path check) — `src/modules/asks/service-helpers.ts` (PR #15)
- **open** · Helpers emailed — one email with unsubscribe (PR #15); a reply doesn't post under the ask: [reply-by-email](features/reply-by-email/SPEC.md)
- **done** · "I can help" — `/api/asks/offer`, `/api/asks/know-someone` (PR #15)
- **done** · Ask via helper — `/api/asks/ask-helper` (PR #15)
- **open** · Answers (comments) — in the app, reportable (PR #15); not by email: [reply-by-email](features/reply-by-email/SPEC.md)
- **done** · Tabs and archive search — Open, Mine, Answered, Closed and one search over asks and answers (asks-tools)
- **done** · Status — close with an outcome, renew, admin remove (PR #15); admin pin and reopen (asks-tools)
- **done** · Admin › Asks & digest — schedule (PR #17); the Admin › Asks page with counts, waiting asks, pins, reports and the allowance (asks-tools)
- **done** · Skip ("Not this week") — `/api/asks/skip` (PR #17)
- **dropped** · Reactions, audiences, editing posts — Commonhall didn't have them; the feed has reactions and editing (Community)

### Messaging and DMs
- **done** · Member-to-member DMs — `src/modules/messages` (Community)
- **open** · Intro threads with guests — [reply-by-email](features/reply-by-email/SPEC.md)
- **done** · DM email notifications — `src/modules/messages/email.ts`, 15-minute batch (PR #13)
- **open** · Reply by email — the weekly email only: [reply-by-email](features/reply-by-email/SPEC.md)
- **done** · "Who can message me" — privacy switches (PR #20)
- **done** · Admins can't read DMs — no admin route to threads (Community)
- **done** · Max message 4,000 chars — `MESSAGE_LIMITS` (Community)

### Notifications and the weekly email
- **open** · Today (member home) — `src/shell/today.ts` (PR #17), "Check your card" filled (fix-small); no jobs card: [profile-confirm-lines](features/profile-confirm-lines/SPEC.md)
- **done** · Weekly digest — `src/shell/weekly-email.ts`, day, hour and time zone (PR #17)
- **open** · Digest reply codes — HELP, SKIP, YES, NO (PR #17); no RIGHT, HIDE, FIX: [profile-confirm-lines](features/profile-confirm-lines/SPEC.md)
- **done** · Digest signed links — `/weekly`, one answer per item (PR #17)
- **done** · Digest preview and test — `/admin/weekly-email` (PR #17)
- **done** · Email prefs — per topic on Your card, `/api/email/preferences` (PR #13)
- **done** · One-click unsubscribe — `src/platform/email/unsubscribe.ts` (PR #13)
- **done** · Other emails — `src/platform/email/kinds.ts`; the real delete replaced the delete-request email (PR #20)
- **dropped** · In-app notification centre / push — Commonhall didn't have one; badges and unread counts (Community)

### Job board
- **done** · Link a hiring tool — `src/modules/job-board/rules-feeds.ts` (PR #21)
- **done** · 12 public ATS feeds (no key) — `rules-feeds.ts` (PR #21)
- **done** · Hourly pull — `service-pull.ts` (PR #21)
- **done** · Manual jobs — `/api/job-board/jobs/add`, `remove` (PR #21)
- **done** · Founder controls — pull, hide, remove (PR #21)
- **done** · Members' board — `/jobs` (PR #21)
- **done** · Public board — `/public/jobs`, off until an admin turns it on (PR #21)
- **done** · Website widget — `/api/job-board/widget.js` (PR #21)
- **done** · Admin › Job board — `/admin/jobs` (PR #21)
- **done** · Jobs on the card, profiles, the directory and Today — [jobs-on-cards](features/jobs-on-cards/SPEC.md)

### Perks
- **done** · Admin › Perks — `/admin/perks`, `src/modules/perks/service.ts` (PR #18)
- **done** · `/perks` page — (PR #18)
- **done** · Today card and menu entry — `PerksCard`, `perks/manifest.ts` (PR #18)

### Integrations
- **done** · Slack connect — `src/modules/chat`, sealed tokens (PR #18)
- **done** · Discord connect — (PR #18)
- **done** · Outbound posts — `src/modules/chat/service-posts.ts` (PR #18)
- **done** · Slack `/ask` slash command — `src/shell/slack-ask.ts` (PR #18)
- **done** · Retry and errors — `src/modules/chat/client.ts` (PR #18)
- **open** · Inbound mail webhook — Resend only (PR #13, PR #17); no Postmark, MIME or shared key: [reply-by-email](features/reply-by-email/SPEC.md)
- **done** · Exports — partner report CSV and print (PR #14), member JSON export (PR #20)
- **done** · Job board widget — (PR #21)
- **dropped** · Outgoing webhooks / public REST API / Zapier — Commonhall didn't have them
- **dropped** · Calendar, CRM, Airtable, HubSpot, LinkedIn import — Commonhall didn't have them; CRM export is on the gaps list

### Admin
- **open** · Console home — [admin-console](features/admin-console/SPEC.md)
- **done** · Members list — `/admin/members` (Community)
- **done** · Member actions beyond resend — remove, role, unban, reinvite (Community); the admin delete (PR #20)
- **done** · Invites — the legal basis for fill-in is recorded once for the community (PR #16)
- **done** · Import members (CSV) — up to 20,000 rows (PR #12)
- **dropped** · Intro log — merge plan: one partner report instead of separate pages (PR #14)
- **done** · Partner report — `src/modules/admin/service-partner-report.ts` (PR #14); no "top sectors" breakdown
- **done** · Send report to partners — up to 20 addresses (PR #14)
- **open** · Admin › Mail — DNS check and test send (PR #19); no do-not-send list, counts or sending log: [admin-console](features/admin-console/SPEC.md)
- **done** · Admin › Village — the Settings Village card, `/admin/credits` (Community, PR #16, PR #19)
- **done** · Admin › Asks & digest, digest preview — digest preview (PR #17); the asks admin page (asks-tools)
- **done** · Admin › Integrations — `/admin/chat` (PR #18)
- **done** · Admin › Job board, Perks — `/admin/jobs` (PR #21), `/admin/perks` (PR #18)
- **done** · Audit log — `/admin/audit-log` (Community)
- **done** · Branding — accent, logo, dark mode (Community); the fund name only on member screens (PR #26)
- **open** · Founder view switch — [admin-console](features/admin-console/SPEC.md)

### Privacy, consent, data export and delete
- **done** · Consent gate for enrichment — the legal basis plus the member's "don't look me up" (PR #16)
- **done** · "Your data" page — (PR #20)
- **done** · Export my data (JSON) — (PR #20)
- **done** · Ask to delete my account — a real delete (PR #20)
- **done** · Hosting & data settings — where the data is kept and whom to ask, on Settings and Your data; the agreement link is still open: [hosting-data-settings](features/hosting-data-settings/SPEC.md)
- **done** · Pooling consent — group join on consent (Community)
- **done** · Do-not-send list — bounces and complaints (PR #13), intro opt-out (PR #10)
- **done** · Data minimisation of outside emails after 90 days — done differently: the person's email is cleared when the intro closes, and the outbox is pruned daily (PR #10, PR #13)

### Security
- **done** · CSRF — same-origin check on every POST (Community)
- **done** · Public POST allow-list — open routes declared in the route kit (Community)
- **done** · Rate limits — database rate limits (Community), no shared sign-in bucket (PR #13)
- **done** · Hashed tokens — sign-in link and invite hashes (PR #12, Community)
- **done** · Signed email tokens — weekly email and unsubscribe tokens (PR #13, PR #17)
- **done** · Secrets at rest — `src/platform/secrets`, chat tokens sealed (Community, PR #18)
- **done** · Security headers — global CSP with per-route exceptions (Community, PR #18, PR #21)
- **done** · Body limits — `src/platform/http/body-limit.ts` (Community, PR #13)
- **done** · Static path traversal guard — Next.js serves static files (Community)
- **done** · Proxy awareness — `src/platform/http/client-ip.ts` (Community, PR #13)

### Languages and accessibility
- **dropped** · i18n — Commonhall had none; other languages are on the gaps list
- **done** · Time zones — the weekly email's time zone (PR #17)
- **done** · Accessibility — skip link, reduced motion (Community)
- **done** · Mobile — phone tab bar (Community)

### Demo mode
- **done** · Demo seed — (PR #25)
- **done** · Long intro history seed — (PR #25)
- **done** · Demo login and banner — (PR #25)
- **done** · Nightly reset — (PR #25)
- **done** · Job board and perks in the demo — [spec](features/demo-jobs-perks/SPEC.md)
