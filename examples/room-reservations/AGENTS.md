# Room reservations application

This directory is the reference application, a separate system from the Intent Kit framework. Start with the [repository agent protocol](../../AGENTS.md), [bootstrap decisions](../../docs/bootstrap.md), and [experiment](../../docs/experiments.md). The application is an experiment in applying that protocol; links are ordinary relative links, not a formal discovery mechanism.

## Intent and current decisions

Let people browse meeting rooms and see their availability. This first slice displays three illustrative rooms and their daily schedules, from 9 AM to 5 PM in the viewer's local context. The selected date starts at the viewer's local date; the example schedule repeats on every date. Available and occupied periods are shown in text as well as color. The data is static and clearly labeled as an example; it does not represent actual bookings. There is no reservation, cancellation, persistence, account, or calendar integration yet.

Node's built-in HTTP server and static browser assets keep the slice runnable without a package installation or database. The browser and Node.js are external dependencies. Room names, capacities, amenities and occupied intervals are illustrative implementation data, not commitments about real facilities. `public/app.js` contains the data and display logic; `server.js` serves the assets. A change to schedule data or time interpretation affects the availability display. There are no modeled external calendar relationships in this slice; future coupling is unknown.

## Run and verify

With Node.js 18 or later, from this directory run `npm start` and visit http://localhost:3000. Set `PORT` to use another port. Run `npm test` for the HTTP smoke test. For human review, inspect the rooms, the text and timeline for available and occupied periods, the example-data notice, the date selector and the layout on a narrow viewport. This procedure is a requested review, not evidence of human acceptance.

For phone-accessible review, the public static browser assets can be prepared through a revision-pinned preview; the experiment record documents the current method and its scope. The proposed [Prepare for Verification capability](https://github.com/JasonMore/intent-kit/blob/9c3df61e900e4963f775aa30d589d3232e903d63/capabilities/prepare-verification.md) in PR #2 describes the framework expectations. It is pending review; this application specializes that proposal without assuming it has merged. See [the experiment record](../../docs/room-browsing-experiment.md) for the initial verification and limitations. Update relevant intent and evidence when behavior changes; do not treat historical observations as proof of a later revision.
