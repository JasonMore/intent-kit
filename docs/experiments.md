# Experiments

## Intent

Validate whether Intent Kit can describe and evolve software across different implementation architectures without unnecessary formalization or duplicated engineering work.

## Reference domain: room reservations

People find available rooms, reserve a time interval, cancel reservations and receive confirmations. The system prevents overlapping confirmed reservations and may synchronize with an external calendar.

The domain is provisional. It is familiar while supporting visual, transactional, asynchronous, concurrent and distributed behavior.

## Proposed reference systems

| Architecture | Focus |
| --- | --- |
| Monolith | Simple initial adoption, local behavior and incremental precision. |
| Monorepo | Shared types, frontend/backend boundaries and package relationships. |
| Microservices | Independent repositories, asynchronous events and versioned contracts. |
| Open-source library | Public API, downstream consumers and dependencies outside the system. |
| Legacy application | Partial modeling, undocumented behavior and implicit coupling. |

Use a shared domain where useful to isolate architectural differences. The library may implement only the scheduling portion. Separate repositories are a provisional organization choice, not a requirement of Intent Kit.

## Candidate experiments

| Change or scenario | Expected observation |
| --- | --- |
| Describe room browsing with natural language | A human and agent can implement and review it without formal types. |
| Add human verification | Evidence records the accepted revision and scope. |
| Add a Playwright test or visual comparison | Verification is enhanced without rewriting intent. |
| Add concurrent reservation constraints | Stronger verification addresses a specific safety property. |
| Change unmodeled code | Synchronization identifies potential effects and uncertainty. |
| Make overlapping changes on two branches | Intent-level conflicts can be surfaced before implementation reconciliation. |
| Extract a service from a monolith | Product intent and decisions remain meaningful across new boundaries. |
| Upgrade an external dependency | Relevant assumptions and contracts can be reevaluated. |
| Reconstruct a capability from its description | Compare observable behavior and identify missing decisions. |
| Describe Intent Kit's own verification capability | The same primitives are useful for meta-level engineering capabilities. |

## Evaluation

Record initial intent, architecture, change, verification method, evidence, observed result, limitations and any decisions that follow. Compare adoption effort and usefulness of added precision. A successful test establishes only its evaluated scope.

## Initial sequence

1. Human review of the project description and primitives.
2. Create a small working monolith with a minimal description and human verification.
3. Evolve one feature and one verification mechanism; preserve prior decisions.
4. Introduce an unmodeled change and concurrent intent changes.
5. Compare additional architectures and introduce tooling only where the experiments justify it.

Status: the first room-browsing slice is implemented as a [reference application](../examples/room-reservations/AGENTS.md); see its [experiment record](room-browsing-experiment.md). Independent agent and human review remain pending.
