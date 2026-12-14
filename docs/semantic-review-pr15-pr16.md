# Semantic review: PRs #15 and #16

Executes the [semantic review plan](proposals/semantic-review-experiment.md) on two open application PRs. [PR #14](https://github.com/JasonMore/intent-kit/pull/14) records a separate retrospective run on PRs #1 and #2.

## Scope and method

On December 14, 2026, an agent compared [PR #15](https://github.com/JasonMore/intent-kit/pull/15) head `17b29d8cbdd9e11fd97f5a13e0de6d3da038366c` and [PR #16](https://github.com/JasonMore/intent-kit/pull/16) head `b05f078367c89b17aa39143f04e0504da1755a33` against their common base, main `defff9f75f8d6025794e768acc86fb33b919512f`. It read the root and [application](../examples/room-reservations/AGENTS.md) entry points, the [reservation record](reservation-slice.md) and both diffs. It ran `git merge-tree` and `npm test` (`node --test`) on Node 26.13.1 for each head and for an uncommitted local merge of both, plus an ad hoc HTTP probe of the merge. Neither PR was modified. The agent knew the purpose of the experiment, so this is not a blind detection test.

## Findings

Confirmed:

- **Intent contradiction.** PR #15 changes the established 30-minute increment to 15 minutes, "allowing 15-minute reservations for greater scheduling flexibility". PR #16 adds "Reservations must last at least 30 minutes", enforced independently of the increment. The merged entry point states both. The 15-minute reservation is the stated purpose of #15 and is prohibited by #16.
- **Clean textual merge, failing behavior.** `git merge-tree` reports no conflict; GitHub reports both PRs mergeable. Each head passes its tests (#15: 1/1, #16: 2/2). The merge fails 1 of 2: #15's test expects 201 for `555–570` and gets 400. The probe returned 400 "Reservations must last at least 30 minutes." for 15-minute requests and 201 for `600–645`.
- **Unverified emergent behavior.** The merge accepts 45-minute and quarter-hour-offset reservations of 30 minutes or more. Neither PR specifies or tests this. #16's minimum-duration error path, unreachable on its own grid, becomes reachable.
- **No automated gate.** The repository has no CI configuration and neither PR reports checks. Merging both in either order would put a failing test on main unless someone runs `npm test` on the merged revision.
- **Evidence applicability.** Each PR's `npm test` result and #15's headless Chromium check apply to that head only. They do not establish the merged revision. No human review or authorization exists for either PR.

Inferred or uncertain:

- #16's rationale ("preserve the rule if scheduling precision changes") suggests its author anticipated finer increments. This favors a minimum over 15-minute bookings but does not establish the maintainer's choice.
- #15 reverses the 30-minute decision in the [reservation record](reservation-slice.md), which lists "require finer slots" as a revisit trigger. #15 does not record that trigger, its rationale beyond flexibility, or the superseded decision. #16 does not record why 30 minutes. Both are decision-record gaps under the root protocol.
- The merged UI would offer 15-minute end choices that the server rejects when under 30 minutes. The server error is reported, but the choice set no longer reflects the rule.
- Affected relationships: interval validation, conflict serialization (the new check runs after `BEGIN IMMEDIATE`, so an invalid request briefly holds the write lock) and the browser form. Persistence and conflict semantics otherwise appear unchanged.

## Proposed reconciliation (intent first)

The maintainer chooses one; this record does not:

1. **Quarter-hour precision, 30-minute minimum.** Keep #15's 15-minute start and end grid and #16's minimum. Drop "allowing 15-minute reservations" and state the flexibility gained (offset starts, 45-minute and longer non-hour lengths). Record the superseded 30-minute increment and its trigger.
2. **15-minute reservations.** Accept #15's intent and decline #16 or lower its minimum to 15 minutes.
3. **30-minute grid.** Decline #15; #16 then adds only a currently redundant guard.

After the decision, implementation impacts follow. Under option 1: update #15's test intervals, add tests for 45-minute and offset bookings and for the minimum error, and limit or explain end choices under 30 minutes in the form. Verification requires `npm test` and a narrow-viewport browser check on the merged revision, plus human review. Prior results do not transfer.

## Limits and effort

One agent, one session, about 10 tool calls and under 15 minutes of wall-clock time; not timed precisely. No independent ground truth for missed relationships. A conventional diff showed the changed lines and no conflict; the contradiction appeared from reading both entry-point changes together and was confirmed only by running tests on a merge. Small diffs and explicit intent statements made detection easy; this does not show detection in larger or less documented changes. Human review of this analysis is pending.
