# dec-006 — SQLite persistence; immediate transaction serializes conflict check/write

Status: established.

Durable state across restarts with shared database and compatible locking; not a distributed guarantee. No automatic backup or access control. Revisit for independent databases or incompatible filesystem locking. Other storage alternatives unknown.

Origin / evidence: [PR #10](https://github.com/JasonMore/intent-kit/pull/10), [reservation record](../../../../docs/reservation-slice.md).

Historical identifier: A06.
