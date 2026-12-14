# Reservation slice

## Decisions

The maintainer chose reservation-backed availability over the prior repeating illustrative occupied periods while preserving browsing where practical ([PR #10](https://github.com/JasonMore/intent-kit/pull/10)). This changes the meaning of the schedule. The [application entry point](../examples/room-reservations/AGENTS.md) records current behavior and constraints.

Half-open intervals permit adjacent bookings. Thirty-minute slots within existing display hours keep the interface small; local wall time avoids a time-zone model for a single context. Omitting identity and cancellation keeps the slice focused but makes it unsuitable for real facilities. SQLite persists reservations and its immediate transaction serializes conflict checks and writes across processes sharing a database. This relies on compatible filesystem locking; independent databases and distributed deployments are outside the guarantee.

Reconsider these choices if users span time zones, require finer slots or hours outside the displayed window, need identity or cancellation, or deploy across independent databases or filesystems without compatible locking. These are future triggers, not historical decision criteria. No other storage or time-model alternatives were recorded as considered; their historical evaluation is unknown.

## Duration reconciliation

The maintainer selected option 1 from [PR #17](https://github.com/JasonMore/intent-kit/pull/17): quarter-hour endpoints with a 30-minute minimum and an interface that prevents invalid durations. This supersedes the original 30-minute grid and PR #15's proposed 15-minute reservations, while retaining PR #16's minimum. Quarter-hour precision permits offset starts and 45-minute durations; the minimum excludes shorter bookings. PR #17 records the alternatives and conflict. The server must enforce the minimum independently of the interface. Revisit the minimum if shorter bookings become a requirement.

PR #10's historical verification and acceptance remain evidence for that revision and scope. PRs #15 and #16 were verified independently; their checks do not verify this integration. The PR #17 local merge failed the 15-minute test and is not evidence of the reconciled implementation. New integrated automated and human verification are required.

The server checks the minimum before acquiring the SQLite write lock. The form limits starts to 4:30 PM and rebuilds end choices at least 30 minutes after the selected start, retaining a previously selected end when valid. This prevents invalid duration selections without disabling conflict feedback; the server remains authoritative.

On December 14, 2026, `npm test` passed on integrated application revision `804c5305bb6a0ada26c0e8c23c592c51d5a8f09c`: minimum rejection, 45-minute and adjacent offset bookings, persistence and concurrent conflicts. Headless Chromium at 375 × 812 checked valid end options for every start, booked and displayed a 45-minute interval, and observed no horizontal overflow or page errors. These checks do not establish accessibility conformance or human acceptance.

## Discovery experiment

In a fresh session without the founding conversation, the agent initially found an empty workspace and reported no application. After the maintainer supplied the repository, location and PR #8, it followed root and application instructions and reviewed the browsing evidence and semantic-review plan. It identified static data, prior acceptance scope, open time and storage decisions, and the earlier phone preview access failure before implementation. This was not a controlled independent-agent experiment: the maintainer supplied discovery targets and later decisions; no independent observer evaluated discovery. Automated synchronization was not tested. The maintainer said PR #9 was closed because the empty workspace was a Codex mobile limitation, not an accepted framework requirement. The semantic-review plan is not evidence that its comparisons were completed.

## Verification and evidence

- Earlier human acceptance covered the [static browsing preview](room-browsing-experiment.md), not the stateful reservation workflow. That static preview could not exercise the backend.
- On December 12, 2026, the agent ran `npm test` on Node 24.22.3 for PR #10 application revision `4979c7d99b9f01f29478397bd7845bbd8953cbae`. It passed persistence across restart, invalid and adjacent intervals, and simultaneous conflicting requests through two server processes sharing an isolated database. Headless Chromium at 375 × 812 showed three rooms without horizontal overflow; a reservation and conflicting attempt produced the expected feedback, with no page errors. The agent cleared its synthetic browser-check reservation afterward. These checks do not establish accessibility conformance or human verification.
- The initial temporary Cloud preview returned 503 on the maintainer's phone; the agent found the server stopped, restarted it and checked its local response. The maintainer then used the mobile preview, reported “everything works as expected,” and approved merge. The screenshot showed an overlapping-reservation error. The agent recorded the acceptance and merge authorization for head `4979c7d99b9f01f29478397bd7845bbd8953cbae` in [PR #10](https://github.com/JasonMore/intent-kit/pull/10#issuecomment-7656769549), and merged it as `07f7f1c9302a90a41ad8fa9a6c74b207384c6936` ([result](https://github.com/JasonMore/intent-kit/pull/10#issuecomment-7656772923)). The source conversation is not independently accessible from the PR. The report does not specify each action tested or establish accessibility conformance.

The preview was temporary, used isolated synthetic data and could stop or lose its database with the Cloud environment; it was not production hosting. Current verification requirements are in the application entry point.

After restoring the existing one-hour default in application revision `cdf43755e57a3fae1fa8e7dca0113ba06f2cff03`, `npm test` and the same mobile duration, booking and layout checks passed again; the default was also checked. The synthetic browser-check booking was removed from the isolated preview database.
