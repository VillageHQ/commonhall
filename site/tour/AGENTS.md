# site/tour — the built landing-page tour

Generated output: `pnpm tour:build` (tour/build.mjs) writes these files from the app's own components. Never edit
them by hand; change `tour/src/` and rebuild. `pnpm tour:check` (and src/test/site-tour.test.ts) fails when they are stale.
