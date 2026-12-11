# Proposal: Evolve room browsing into room reservations

Status: proposed; not an established requirement.

## Intent

A person can reserve an available room for a specified period. The system prevents overlapping confirmed reservations.

## Scope

- Select a room and time interval, create a reservation, persist it across application restarts, and reflect it in displayed availability.
- Define interval boundaries, invalid inputs, and conflict behavior as explicit decisions before relying on them. Verify concurrent conflicting requests cannot both succeed.
- Preserve existing room browsing behavior or explicitly propose semantic changes.
- Leave cancellation, identity, external calendars and distributed architecture outside this slice unless separately agreed.

## Verification

Provide an accessible running application for the human reviewer, not only a static representation. Use isolated synthetic data and avoid exposing private data or unnecessary privileges. Record access failures separately from blocked verification. Add automated tests for persistence, interval conflicts and concurrent requests, plus an interactive browser check. Evaluate continued applicability of earlier acceptance evidence. Do not claim human access until confirmed.

## Framework experiment

Start a fresh agent from current main and AGENTS.md. Record which existing understanding it discovers, which decisions require clarification, and how it reconciles changes to intent and implementation. Refresh relevant accepted understanding before significant actions and report drift. Coordinate with the accepted semantic review experiment plan; do not require automated synchronization or a formal schema.

## Open decisions

Storage, hosting, UI and API design remain implementation choices. Resolve interval and availability semantics explicitly. No implementation or deployment is authorized by this proposal alone.
