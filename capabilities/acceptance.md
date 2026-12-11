# Acceptance

## Intent

Recognize and preserve acceptance of a change without requiring redundant actions from its reviewer.

## Decisions

- Acceptance can be explicit (a review, comment, verbal statement or chat message) or implicit through an action whose meaning is established by the applicable policy.
- A human-initiated pull request merge can constitute acceptance of the changes under review.
- Do not require a separate approval comment or review when the applicable policy recognizes the merge as acceptance.
- Acceptance, verification results and authorization are distinct. Acceptance does not establish that all possible checks passed or override other required checks or approvals.
- An agent-initiated merge is not inherently evidence of human acceptance. Agent self-approval requires a separate applicable authorization policy.

- Acceptance can apply to a subset of a change; independent acceptance results can coexist for different subjects and scopes.
- Acceptance of one subject does not imply acceptance of related subjects or the complete change.

## Contract

Associate acceptance with the subject, scope, applicable revision, actor or actor attribution, and evidence to the extent available. Do not infer human acceptance from a merge event alone when the actor or applicable policy is uncertain. Record uncertainty instead of inventing attribution.

Evaluate whether earlier acceptance remains applicable after a revision changes. Preserve original evidence and its revision. Record the rationale for continued applicability separately. If applicability is uncertain, report the affected acceptance as pending or uncertain. Do not transfer revision-specific execution authorization.

## Current Intent Kit policy

For this repository, a merge personally initiated by the human maintainer constitutes acceptance of the changes under review. No separate comment or GitHub approval is required. This policy does not bypass branch protection or other applicable verification and authorization requirements.

Agents must not merge on their own authority. GitHub may identify an agent acting through the maintainer's account as the same user. Until a stronger attribution mechanism is needed, use available context and provenance to distinguish human actions from agent actions. Do not treat the account identity alone as proof of human initiation.

## Origin and example

GitHub prevented the human maintainer from formally approving a PR authored by an agent operating through the same account. The maintainer selected merge-as-acceptance rather than requiring a redundant comment.

The maintainer subsequently reported personally merging [PR #2](https://github.com/JasonMore/intent-kit/pull/2). GitHub confirms the PR was merged on December 11, 2026 at 21:23:08 UTC.

- Subject: Prepare for Verification framework specification.
- Reviewed PR head: `9c3df61e900e4963f775aa30d589d3232e903d63`.
- Merge commit: `cefdd15f2f5a4250508dc53b3ef64f3903b8623c`.
- Result: human acceptance of the specification under the maintainer's stated decision.
- Evidence: PR merge metadata and the maintainer's statement in the design conversation.
- Limitation: the merge metadata alone does not establish that a human initiated it; attribution is based on the maintainer's statement. No application deployment or runtime verification is implied.

## Verification

Review whether the policy accurately represents the maintainer's decision and preserves distinctions between acceptance, verification and authorization. Human acceptance of this proposed specification remains pending until the maintainer accepts it.
