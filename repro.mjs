import { firefox } from 'playwright';

const browser = await firefox.launch();
console.log('Firefox', browser.version());
const page = await browser.newPage();
const workerPromise = page.waitForEvent('worker');
await page.evaluate(() => {
  const source = 'onmessage = () => { const start = Date.now(); while (Date.now() - start < 3000); }';
  window.worker = new Worker(URL.createObjectURL(new Blob([source])));
});
const worker = await workerPromise;
await page.evaluate(() => window.worker.postMessage(0));
await page.waitForTimeout(200); // the worker is now inside its loop
console.log(await worker.evaluate('1 + 1'));
await browser.close();
