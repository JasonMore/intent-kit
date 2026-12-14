# Proposal: Improve verification itself

Status: proposed experiment; not an established policy.

## Intent

Make verification reusable, trustworthy and progressively more effective without mandating a provider or formalism.

## Experiment

After reservation timing reconciliation, select the existing non-overlap contract as a high-consequence target. Compare existing cross-process tests with one suitable stronger check, such as a bounded concurrency model. Choose the lowest-cost method that answers the question; distinguish model properties from implementation guarantees.

- Map the check to the contract, relevant implementation and dependencies. Record assumptions, bounds and the revision at which correspondence was confirmed.
- Demonstrate that the check detects a deliberately broken variant or model, as appropriate; distinguish model mutation from a real implementation defect. Isolate and discard mutations. Restore and rerun the baseline. Report findings without weakening the contract.
- Make the check discoverable and reproducible for a fresh agent; record when changes require reassessment.
- Review prior verification gaps (including preview access and integrated-revision checks). Propose the most useful improvement to reusable verification or preparation capabilities. Distinguish product defects, verifier defects and environment failures.
- Present concise revision-scoped evidence, outstanding requirements and limitations for human review. Evaluate whether the evidence enables a review decision without detailed code inspection; do not bypass existing approval policy.

## Evaluation

Record defects detected, blind spots, effort, rerun cost and whether the check remains aligned with implementation. A passing model alone is not proof of the production implementation. Do not add a mandatory schema, global readiness gate, scheduled maintenance or tooling platform without evidence of need.

## Sources

- [Self-reinforcing quality / adopting verification pattern](https://lethain.com/adopting-verification-pattern/)
- [Shipping 100+ PRs to production in a week](https://lethain.com/passing-100-prs-in-a-week/)
- [pstack: create formal verification skill](https://github.com/cursor/plugins/blob/main/pstack/skills/create-formal-verification-skill/SKILL.md)
