# Authorization and Delegation

## Intent

Enable an authorized actor to delegate an engineering action to another actor while preserving who made the decision, who granted permission, and who executed the action.

## Relationships

- [Acceptance](cap-002-acceptance.md): records whether the reviewer accepts the subject under review.
- [Prepare for Verification](cap-001-prepare-verification.md): enables required verification before acceptance or execution.
- Verification: establishes results within a defined scope.
- Evidence: preserves the provenance of decisions, authorization and execution.

## Decisions

- Distinguish verification, acceptance, authorization and execution. None automatically implies the others.
- An authorized human can grant an agent permission to perform a specific action on their behalf through chat, verbal instruction, a PR comment or another suitable channel.
- A single unambiguous instruction can express both acceptance and authorization. Acceptance alone does not grant permission to execute.
- Record the authorizing actor separately from the executing actor, even when both use the same account.
- Delegated execution is not agent self-approval.
- Apply the same model to other engineering actions, such as deployments, releases and migrations, subject to their applicable policies.

## Contract

Before executing a delegated action, establish the authorizing actor, their authority, the permitted action, subject, scope, applicable revision or state, and any conditions. Confirm that authorization still applies at execution time. Do not execute if authorization is ambiguous, revoked, stale, or conflicts with applicable policy.

A material change after acceptance requires renewed acceptance. For a revision-specific merge authorization, any change to the authorized PR head requires renewed authorization. Respect required checks, branch protection and other approval requirements.

Record the authorization and its provenance before execution. Record the actual execution result afterward, including the resulting revision or other evidence when available. Do not describe an attempted or failed action as successful.

## Initial implementation: delegated PR merge

For Intent Kit, the human maintainer may accept a PR and explicitly authorize an agent to merge it.

1. Identify the PR and applicable head revision. Check acceptance, authorization and required merge conditions.
2. Record the human's acceptance and merge authorization in a PR comment before merging. Attribute the instruction to its actual source and distinguish the agent's record from a direct human statement.
3. Recheck the PR head and applicable conditions. Use a revision-bound merge operation when available; otherwise disclose the limitation and do not claim atomic revision protection.
4. Execute the merge on behalf of the human maintainer, without bypassing applicable controls.
5. Record the result and resulting merge revision in the PR, or reference the existing merge event if it supplies the relevant evidence. Report failures or unresolved uncertainty.

The PR comment is an initial evidence mechanism, not a universal framework requirement. Do not publish private conversation transcripts or unnecessary personal information. A concise attribution and a reference to the source when available and appropriate are sufficient. If the source cannot be independently accessed, disclose that limitation.

### Illustrative evidence

For a human instruction accepting a particular PR and authorizing its merge, a pre-execution comment could say:

> The human maintainer accepted PR #N at head revision SHA and explicitly authorized an AI agent to merge it on their behalf. Source: ChatGPT conversation. Recorded by the executing agent. Merge execution is pending.

After successful execution, record that the agent performed the merge under this authorization and identify the resulting revision. Do not claim the human personally executed the merge.

## Verification

Check that acceptance and authorization are attributed to the human, execution is attributed to the agent, and the recorded evidence refers to the applicable revision. Check that a changed revision or missing authorization prevents execution under the initial policy.

Human review of this specification is pending. The example is illustrative; no delegated merge has been performed by this specification.
