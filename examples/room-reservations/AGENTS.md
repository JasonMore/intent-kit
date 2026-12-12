# Room reservations application

This reference application is a separate system from the Intent Kit framework. Start with the [repository protocol](../../AGENTS.md), [bootstrap](../../docs/bootstrap.md), and [experiments](../../docs/experiments.md). See the [initial browsing experiment](../../docs/room-browsing-experiment.md) and [reservation slice record](../../docs/reservation-slice.md) for evidence and limitations.

## Intent and decisions

People can browse rooms and reserve an available room for a period. Confirmed reservations for the same room must not overlap. Three rooms, their names and attributes are synthetic; the displayed availability now comes from reservations rather than repeating example occupied periods. The selected date initially uses the viewer's local date. The daily schedule covers 9 AM–5 PM and reservations use 30-minute increments within that window. Dates and times are local wall-clock values shared by users, with no time-zone conversion; this assumes all users share one local context. Any valid calendar date is allowed, including past dates, for this illustrative application.

Intervals are half-open: a reservation ending at 10:00 does not conflict with one starting at 10:00. Start must precede end. Every successful reservation is immediately confirmed; no identity or personal information is collected. Cancellation, modification, authentication, external calendars and distributed deployment are out of scope. The browser reports validation and conflict errors and reloads availability after a conflict; other browsers may be stale until refreshed. No real facilities or sensitive data should be represented.

Node 24 or later, its built-in SQLite module, a writable local database file and a browser are dependencies. A SQLite immediate transaction serializes conflict checks and writes across processes sharing the same database on a filesystem with SQLite-compatible locking. This is not a guarantee across independent databases, unsupported network filesystems or distributed deployments. The database contains synthetic shared state and has no access control; expose it only in an appropriately protected, isolated environment. Data persists across server restarts while the database file survives; it is not backed up automatically.

## Run and verification

Run `npm start` in this directory and visit http://localhost:3000. Set `PORT` to change the port and `RESERVATIONS_DB` to select an isolated database file; the default is `reservations.sqlite` here. Run `npm test` for HTTP, validation, interval conflict, persistence and concurrent cross-process checks. For human review use an isolated database, exercise browsing, reservation, conflict feedback and date changes on a narrow viewport, and record the revision and access result. Automated tests and an agent's browser checks do not establish human access or acceptance. Earlier acceptance of the static preview applies to that historical display, not this stateful behavior.
