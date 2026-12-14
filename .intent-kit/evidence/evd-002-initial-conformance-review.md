# evd-002 — Initial conformance review

Date: 2026-12-14. Baseline: [55a60e3](https://github.com/JasonMore/intent-kit/tree/55a60e3505a2acb2a64e6cbb715f072fe53a0ecf). Method: [ver-002](../verification/ver-002-evaluate-conformance.md), agent inspection of the repository tree, manifesto, AGENTS.md, selected decision/verification records and PR #18/#22/#26 metadata. Reviewer participated in development; not independent. Partial audit, not an assertion of global compliance.

- Verified, local structure: 38 framework and 16 application decision files; 0 malformed decision filenames; both aggregate decision tables absent. Separate system roots exist. This does not establish completeness of historical capture.
- Historical deviation: contemporaneous capture (dec-028) was not followed in the naming discussion. The merged correction [PR #26](https://github.com/JasonMore/intent-kit/pull/26) introduced dec-038. Current conversational behavior remains unverified; ver-001 explicitly has not run.
- Confirmed deviation, status synchronization: dec-038 still calls itself unaccepted despite #26 merge and explicit authorization; dec-036/037 retain pending-review status and dec-029 has an obsolete conditional supersession. Corrected in #22 without changing their semantics.
- Confirmed deviation, discoverability: dec-025 links to the removed capabilities/authorization-delegation.md; dec-027 links to the removed docs/decisions/comprehension-through-relationships.md. Corrected in #22; repository-wide link verification not performed.
- Verified, scoped example of semantic reconciliation: #18 records quarter-hour endpoints and minimum 30 minutes, cites conflicting proposals and reports integrated checks distinct from earlier checks. No tests rerun and no current runtime claim.
- Uncertain: completeness and fidelity of historical decisions, acceptance provenance beyond sampled PRs, applicability of all historical evidence.
- Not evaluated: fresh-agent decision-capture experiment, independent reviewer agreement, runtime behavior, automated synchronization, external integrations, full reference graph, verifier sensitivity.

Conclusion: the manual review detects genuine drift in status and links, and distinguishes corrective policy from verified behavior. The findings do not establish that the system fully conforms or that the reviewer detects every deviation.
