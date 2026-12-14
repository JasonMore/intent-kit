# Room reservations application

This reference application is separate from the Intent Kit framework. Start with the [repository protocol](../../AGENTS.md), [bootstrap](../../docs/bootstrap.md), and [experiments](../../docs/experiments.md). The [browsing](../../docs/room-browsing-experiment.md) and [reservation](../../docs/reservation-slice.md) records preserve historical evidence.

See the [decision records](.intent-kit/decisions/) for rationale, provenance and superseded choices.

## Intent and decisions

People browse rooms and reserve available periods. Confirmed reservations for the same room must not overlap. The three rooms and their attributes are synthetic; availability reflects stored reservations. The selected date initially uses the viewer's local date. Any valid date, including a past date, is allowed. The schedule is 9 AM–5 PM; start and end times use 15-minute increments, and reservations last at least 30 minutes. The interface prevents selection of shorter durations. Times are shared local wall-clock values without time-zone conversion, assuming one local context.

Intervals are half-open: adjacent reservations may share an endpoint. Start must precede end. Successful reservations are immediately confirmed; no identity or personal information is collected. Cancellation, modification, authentication, external calendars and distributed deployment are out of scope. The browser reports validation and conflict errors and refreshes availability after a conflict; other browsers may remain stale until refreshed. Do not use real facility or sensitive data.

Node 24+, its built-in SQLite module, a writable local database and a browser are dependencies. An immediate SQLite transaction serializes conflict checks and writes across processes sharing a database with SQLite-compatible filesystem locking. Independent databases, unsupported network filesystems and distributed deployments are outside this guarantee. A failed or busy database does not confirm a reservation. The database has no access control or automatic backup; use a protected, isolated environment. Reservations survive restarts while the database file survives.

## Run and verify

From this directory run `npm start` and visit http://localhost:3000. Set `PORT` to change the port or `RESERVATIONS_DB` to select a database; the default is `reservations.sqlite` here. Run `npm test` for HTTP, validation, interval conflict, persistence and concurrent cross-process checks. For human review, use isolated data; exercise browsing, valid and invalid duration selection, reservation, conflict feedback and date changes on a narrow viewport. Record revision, access and result. Agent checks do not establish human access or acceptance.
