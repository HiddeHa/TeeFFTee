// 6cd7249467e8e9b6960cac1ad25564fc2632d96a
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _nodeChild_process = require("node:child_process");
var _test = require("@playwright/test");
var _process$env$PLAYWRIG;
/**
 * End-to-end tests: the app as a browser actually sees it.
 *
 * Two deliberate choices:
 *
 *  - The suite builds and serves the production output on its own port. `next
 *    dev` would be quicker to start, but it allows only one dev server per
 *    directory: any stray (or the one you are already running) makes the suite
 *    fail to boot, and its HMR socket requirement is one more thing that can
 *    leave the page unhydrated. `next start` has neither problem, and it is what
 *    ships.
 *
 *  - `DATABASE_URL` is blanked for that server, so every assertion reads the
 *    committed catalogue snapshot and the curated content files. A suite that
 *    depended on live Postgres would pass or fail depending on when the crawler
 *    last ran, which is exactly the kind of test that gets ignored.
 */
const PORT = Number((_process$env$PLAYWRIG = process.env.PLAYWRIGHT_PORT) !== null && _process$env$PLAYWRIG !== void 0 ? _process$env$PLAYWRIG : 3100);
// `localhost`, not `127.0.0.1`: Next's dev server only accepts the HMR socket from
// the origins it recognises, and a rejected socket leaves the page server-rendered
// forever — every click a no-op, every test a confusing timeout.
const baseURL = `http://localhost:${PORT}`;

/**
 * The database specs start their own Postgres containers, so CI must have Docker.
 *
 * Checked once here, before any spec or build runs, so a missing daemon aborts the
 * job with the reason `docker info` gave. A throw inside a spec's `beforeAll` would
 * instead be retried for every test in that file and report a cascade that says
 * nothing about the environment.
 */
function assertDockerForCi() {
  if (!process.env.CI) return;
  try {
    (0, _nodeChild_process.execFileSync)("docker", ["info"], {
      stdio: "pipe",
      timeout: 15000
    });
  } catch (error) {
    var _stderr;
    const stderr = (_stderr = error.stderr) === null || _stderr === void 0 ? void 0 : _stderr.toString().trim();
    throw new Error("The database specs need Docker in CI, and `docker info` failed. " + "Without it these specs would silently skip.\n" + (stderr || (error instanceof Error ? error.message : String(error))));
  }
}
assertDockerForCi();
var _default = exports.default = (0, _test.defineConfig)({
  testDir: "./e2e",
  // The pages are few and the dev server compiles per route; one worker keeps a
  // cold start from turning into a pile of timeouts.
  fullyParallel: false,
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  timeout: 60000,
  expect: {
    timeout: 10000
  },
  reporter: process.env.CI ? [["github"], ["html", {
    open: "never"
  }],
  // A green CI run may not contain a skipped spec; see e2e/skip-guard.ts.
  ["./e2e/skip-guard.ts"]] : [["list"]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure"
  },
  projects: [{
    name: "desktop",
    testIgnore: /\.mobile\.spec\.ts$/,
    // The pinned board is a `lg` layout, so the layout tests need a desktop
    // viewport rather than Playwright's 1280x720 default.
    use: {
      ..._test.devices["Desktop Chrome"],
      viewport: {
        width: 1280,
        height: 800
      }
    }
  }, {
    name: "mobile",
    testMatch: /\.mobile\.spec\.ts$/,
    use: {
      ..._test.devices["Pixel 7"]
    }
  }],
  webServer: {
    command: `npm run build && npx next start --port ${PORT}`,
    url: baseURL,
    // Builds once, then reuses the running server on later runs.
    reuseExistingServer: !process.env.CI,
    timeout: 300000,
    env: {
      DATABASE_URL: ""
    }
  }
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfbm9kZUNoaWxkX3Byb2Nlc3MiLCJyZXF1aXJlIiwiX3Rlc3QiLCJfcHJvY2VzcyRlbnYkUExBWVdSSUciLCJQT1JUIiwiTnVtYmVyIiwicHJvY2VzcyIsImVudiIsIlBMQVlXUklHSFRfUE9SVCIsImJhc2VVUkwiLCJhc3NlcnREb2NrZXJGb3JDaSIsIkNJIiwiZXhlY0ZpbGVTeW5jIiwic3RkaW8iLCJ0aW1lb3V0IiwiZXJyb3IiLCJfc3RkZXJyIiwic3RkZXJyIiwidG9TdHJpbmciLCJ0cmltIiwiRXJyb3IiLCJtZXNzYWdlIiwiU3RyaW5nIiwiX2RlZmF1bHQiLCJleHBvcnRzIiwiZGVmYXVsdCIsImRlZmluZUNvbmZpZyIsInRlc3REaXIiLCJmdWxseVBhcmFsbGVsIiwid29ya2VycyIsImZvcmJpZE9ubHkiLCJCb29sZWFuIiwicmV0cmllcyIsImV4cGVjdCIsInJlcG9ydGVyIiwib3BlbiIsInVzZSIsInRyYWNlIiwic2NyZWVuc2hvdCIsInByb2plY3RzIiwibmFtZSIsInRlc3RJZ25vcmUiLCJkZXZpY2VzIiwidmlld3BvcnQiLCJ3aWR0aCIsImhlaWdodCIsInRlc3RNYXRjaCIsIndlYlNlcnZlciIsImNvbW1hbmQiLCJ1cmwiLCJyZXVzZUV4aXN0aW5nU2VydmVyIiwiREFUQUJBU0VfVVJMIl0sInNvdXJjZXMiOlsicGxheXdyaWdodC5jb25maWcudHMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgZXhlY0ZpbGVTeW5jIH0gZnJvbSBcIm5vZGU6Y2hpbGRfcHJvY2Vzc1wiO1xyXG5cclxuaW1wb3J0IHsgZGVmaW5lQ29uZmlnLCBkZXZpY2VzIH0gZnJvbSBcIkBwbGF5d3JpZ2h0L3Rlc3RcIjtcclxuXHJcbi8qKlxyXG4gKiBFbmQtdG8tZW5kIHRlc3RzOiB0aGUgYXBwIGFzIGEgYnJvd3NlciBhY3R1YWxseSBzZWVzIGl0LlxyXG4gKlxyXG4gKiBUd28gZGVsaWJlcmF0ZSBjaG9pY2VzOlxyXG4gKlxyXG4gKiAgLSBUaGUgc3VpdGUgYnVpbGRzIGFuZCBzZXJ2ZXMgdGhlIHByb2R1Y3Rpb24gb3V0cHV0IG9uIGl0cyBvd24gcG9ydC4gYG5leHRcclxuICogICAgZGV2YCB3b3VsZCBiZSBxdWlja2VyIHRvIHN0YXJ0LCBidXQgaXQgYWxsb3dzIG9ubHkgb25lIGRldiBzZXJ2ZXIgcGVyXHJcbiAqICAgIGRpcmVjdG9yeTogYW55IHN0cmF5IChvciB0aGUgb25lIHlvdSBhcmUgYWxyZWFkeSBydW5uaW5nKSBtYWtlcyB0aGUgc3VpdGVcclxuICogICAgZmFpbCB0byBib290LCBhbmQgaXRzIEhNUiBzb2NrZXQgcmVxdWlyZW1lbnQgaXMgb25lIG1vcmUgdGhpbmcgdGhhdCBjYW5cclxuICogICAgbGVhdmUgdGhlIHBhZ2UgdW5oeWRyYXRlZC4gYG5leHQgc3RhcnRgIGhhcyBuZWl0aGVyIHByb2JsZW0sIGFuZCBpdCBpcyB3aGF0XHJcbiAqICAgIHNoaXBzLlxyXG4gKlxyXG4gKiAgLSBgREFUQUJBU0VfVVJMYCBpcyBibGFua2VkIGZvciB0aGF0IHNlcnZlciwgc28gZXZlcnkgYXNzZXJ0aW9uIHJlYWRzIHRoZVxyXG4gKiAgICBjb21taXR0ZWQgY2F0YWxvZ3VlIHNuYXBzaG90IGFuZCB0aGUgY3VyYXRlZCBjb250ZW50IGZpbGVzLiBBIHN1aXRlIHRoYXRcclxuICogICAgZGVwZW5kZWQgb24gbGl2ZSBQb3N0Z3JlcyB3b3VsZCBwYXNzIG9yIGZhaWwgZGVwZW5kaW5nIG9uIHdoZW4gdGhlIGNyYXdsZXJcclxuICogICAgbGFzdCByYW4sIHdoaWNoIGlzIGV4YWN0bHkgdGhlIGtpbmQgb2YgdGVzdCB0aGF0IGdldHMgaWdub3JlZC5cclxuICovXHJcbmNvbnN0IFBPUlQgPSBOdW1iZXIocHJvY2Vzcy5lbnYuUExBWVdSSUdIVF9QT1JUID8/IDMxMDApO1xyXG4vLyBgbG9jYWxob3N0YCwgbm90IGAxMjcuMC4wLjFgOiBOZXh0J3MgZGV2IHNlcnZlciBvbmx5IGFjY2VwdHMgdGhlIEhNUiBzb2NrZXQgZnJvbVxyXG4vLyB0aGUgb3JpZ2lucyBpdCByZWNvZ25pc2VzLCBhbmQgYSByZWplY3RlZCBzb2NrZXQgbGVhdmVzIHRoZSBwYWdlIHNlcnZlci1yZW5kZXJlZFxyXG4vLyBmb3JldmVyIOKAlCBldmVyeSBjbGljayBhIG5vLW9wLCBldmVyeSB0ZXN0IGEgY29uZnVzaW5nIHRpbWVvdXQuXHJcbmNvbnN0IGJhc2VVUkwgPSBgaHR0cDovL2xvY2FsaG9zdDoke1BPUlR9YDtcclxuXHJcbi8qKlxyXG4gKiBUaGUgZGF0YWJhc2Ugc3BlY3Mgc3RhcnQgdGhlaXIgb3duIFBvc3RncmVzIGNvbnRhaW5lcnMsIHNvIENJIG11c3QgaGF2ZSBEb2NrZXIuXHJcbiAqXHJcbiAqIENoZWNrZWQgb25jZSBoZXJlLCBiZWZvcmUgYW55IHNwZWMgb3IgYnVpbGQgcnVucywgc28gYSBtaXNzaW5nIGRhZW1vbiBhYm9ydHMgdGhlXHJcbiAqIGpvYiB3aXRoIHRoZSByZWFzb24gYGRvY2tlciBpbmZvYCBnYXZlLiBBIHRocm93IGluc2lkZSBhIHNwZWMncyBgYmVmb3JlQWxsYCB3b3VsZFxyXG4gKiBpbnN0ZWFkIGJlIHJldHJpZWQgZm9yIGV2ZXJ5IHRlc3QgaW4gdGhhdCBmaWxlIGFuZCByZXBvcnQgYSBjYXNjYWRlIHRoYXQgc2F5c1xyXG4gKiBub3RoaW5nIGFib3V0IHRoZSBlbnZpcm9ubWVudC5cclxuICovXHJcbmZ1bmN0aW9uIGFzc2VydERvY2tlckZvckNpKCk6IHZvaWQge1xyXG4gIGlmICghcHJvY2Vzcy5lbnYuQ0kpIHJldHVybjtcclxuXHJcbiAgdHJ5IHtcclxuICAgIGV4ZWNGaWxlU3luYyhcImRvY2tlclwiLCBbXCJpbmZvXCJdLCB7IHN0ZGlvOiBcInBpcGVcIiwgdGltZW91dDogMTVfMDAwIH0pO1xyXG4gIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICBjb25zdCBzdGRlcnIgPSAoZXJyb3IgYXMgeyBzdGRlcnI/OiBCdWZmZXIgfSkuc3RkZXJyPy50b1N0cmluZygpLnRyaW0oKTtcclxuICAgIHRocm93IG5ldyBFcnJvcihcclxuICAgICAgXCJUaGUgZGF0YWJhc2Ugc3BlY3MgbmVlZCBEb2NrZXIgaW4gQ0ksIGFuZCBgZG9ja2VyIGluZm9gIGZhaWxlZC4gXCIgK1xyXG4gICAgICAgIFwiV2l0aG91dCBpdCB0aGVzZSBzcGVjcyB3b3VsZCBzaWxlbnRseSBza2lwLlxcblwiICtcclxuICAgICAgICAoc3RkZXJyIHx8IChlcnJvciBpbnN0YW5jZW9mIEVycm9yID8gZXJyb3IubWVzc2FnZSA6IFN0cmluZyhlcnJvcikpKSxcclxuICAgICk7XHJcbiAgfVxyXG59XHJcblxyXG5hc3NlcnREb2NrZXJGb3JDaSgpO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcclxuICB0ZXN0RGlyOiBcIi4vZTJlXCIsXHJcbiAgLy8gVGhlIHBhZ2VzIGFyZSBmZXcgYW5kIHRoZSBkZXYgc2VydmVyIGNvbXBpbGVzIHBlciByb3V0ZTsgb25lIHdvcmtlciBrZWVwcyBhXHJcbiAgLy8gY29sZCBzdGFydCBmcm9tIHR1cm5pbmcgaW50byBhIHBpbGUgb2YgdGltZW91dHMuXHJcbiAgZnVsbHlQYXJhbGxlbDogZmFsc2UsXHJcbiAgd29ya2VyczogMSxcclxuICBmb3JiaWRPbmx5OiBCb29sZWFuKHByb2Nlc3MuZW52LkNJKSxcclxuICByZXRyaWVzOiBwcm9jZXNzLmVudi5DSSA/IDEgOiAwLFxyXG4gIHRpbWVvdXQ6IDYwXzAwMCxcclxuICBleHBlY3Q6IHsgdGltZW91dDogMTBfMDAwIH0sXHJcbiAgcmVwb3J0ZXI6IHByb2Nlc3MuZW52LkNJXHJcbiAgICA/IFtcclxuICAgICAgICBbXCJnaXRodWJcIl0sXHJcbiAgICAgICAgW1wiaHRtbFwiLCB7IG9wZW46IFwibmV2ZXJcIiB9XSxcclxuICAgICAgICAvLyBBIGdyZWVuIENJIHJ1biBtYXkgbm90IGNvbnRhaW4gYSBza2lwcGVkIHNwZWM7IHNlZSBlMmUvc2tpcC1ndWFyZC50cy5cclxuICAgICAgICBbXCIuL2UyZS9za2lwLWd1YXJkLnRzXCJdLFxyXG4gICAgICBdXHJcbiAgICA6IFtbXCJsaXN0XCJdXSxcclxuICB1c2U6IHtcclxuICAgIGJhc2VVUkwsXHJcbiAgICB0cmFjZTogXCJyZXRhaW4tb24tZmFpbHVyZVwiLFxyXG4gICAgc2NyZWVuc2hvdDogXCJvbmx5LW9uLWZhaWx1cmVcIixcclxuICB9LFxyXG4gIHByb2plY3RzOiBbXHJcbiAgICB7XHJcbiAgICAgIG5hbWU6IFwiZGVza3RvcFwiLFxyXG4gICAgICB0ZXN0SWdub3JlOiAvXFwubW9iaWxlXFwuc3BlY1xcLnRzJC8sXHJcbiAgICAgIC8vIFRoZSBwaW5uZWQgYm9hcmQgaXMgYSBgbGdgIGxheW91dCwgc28gdGhlIGxheW91dCB0ZXN0cyBuZWVkIGEgZGVza3RvcFxyXG4gICAgICAvLyB2aWV3cG9ydCByYXRoZXIgdGhhbiBQbGF5d3JpZ2h0J3MgMTI4MHg3MjAgZGVmYXVsdC5cclxuICAgICAgdXNlOiB7IC4uLmRldmljZXNbXCJEZXNrdG9wIENocm9tZVwiXSwgdmlld3BvcnQ6IHsgd2lkdGg6IDEyODAsIGhlaWdodDogODAwIH0gfSxcclxuICAgIH0sXHJcbiAgICB7XHJcbiAgICAgIG5hbWU6IFwibW9iaWxlXCIsXHJcbiAgICAgIHRlc3RNYXRjaDogL1xcLm1vYmlsZVxcLnNwZWNcXC50cyQvLFxyXG4gICAgICB1c2U6IHsgLi4uZGV2aWNlc1tcIlBpeGVsIDdcIl0gfSxcclxuICAgIH0sXHJcbiAgXSxcclxuICB3ZWJTZXJ2ZXI6IHtcclxuICAgIGNvbW1hbmQ6IGBucG0gcnVuIGJ1aWxkICYmIG5weCBuZXh0IHN0YXJ0IC0tcG9ydCAke1BPUlR9YCxcclxuICAgIHVybDogYmFzZVVSTCxcclxuICAgIC8vIEJ1aWxkcyBvbmNlLCB0aGVuIHJldXNlcyB0aGUgcnVubmluZyBzZXJ2ZXIgb24gbGF0ZXIgcnVucy5cclxuICAgIHJldXNlRXhpc3RpbmdTZXJ2ZXI6ICFwcm9jZXNzLmVudi5DSSxcclxuICAgIHRpbWVvdXQ6IDMwMF8wMDAsXHJcbiAgICBlbnY6IHsgREFUQUJBU0VfVVJMOiBcIlwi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