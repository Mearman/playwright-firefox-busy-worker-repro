# Firefox: `worker.evaluate` on a busy worker crashes the page

With Playwright 1.66.1, calling `worker.evaluate` while the worker is running a synchronous loop crashes the page in Firefox. The same script prints `2` with 1.65.2.

```sh
npm install
npx playwright install firefox
npm run repro
```

The [workflow](.github/workflows/repro.yml) runs the script against both versions, so the 1.66.1 job is expected to fail.
