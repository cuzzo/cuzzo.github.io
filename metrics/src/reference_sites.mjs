// node metrics/src/reference_sites.mjs -> metrics/data/reference-sites.json
// Layout and type of the three sites the style guide names, read from the rendered page at a desktop and a phone width.
// Needs Chrome and puppeteer-core (not a dependency of this repo): CHROME=/path/to/chrome NODE_PATH=/path/to/node_modules.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';

const puppeteer = createRequire(import.meta.url)(process.env.PUPPETEER || 'puppeteer');
const SITES = {
  gwern: 'https://gwern.net/blog/2026/llm-timetravel',
  ciechanowski: 'https://ciechanow.ski/mechanical-watch/',
  ableton: 'https://learningsynths.ableton.com/en/making-changes/amplitude',
};
const VIEWS = { desktop: [1440, 900], phone: [390, 844] };

const measure = () => {
  const px = (v) => Math.round(parseFloat(v) * 10) / 10;
  const long = [...document.querySelectorAll('p')].filter((e) => e.textContent.trim().length > 200 && e.getBoundingClientRect().width > 100);
  const para = long[Math.floor(long.length / 3)] || long[0];
  const box = para?.getBoundingClientRect(), style = para && getComputedStyle(para);
  const media = [...document.querySelectorAll('canvas,svg,figure,img,video')].map((e) => e.getBoundingClientRect().width).filter((w) => w > 180);
  const h1 = document.querySelector('h1');
  return {
    bodyFont: style?.fontFamily.split(',')[0].replaceAll('"', '') ?? null,
    bodySizePx: style ? px(style.fontSize) : null,
    lineHeightPx: style ? px(style.lineHeight) : null,
    columnPx: box ? Math.round(box.width) : null,
    gutterPx: box ? Math.round(box.left) : null,
    headingFont: h1 ? getComputedStyle(h1).fontFamily.split(',')[0].replaceAll('"', '') : null,
    headingSizePx: h1 ? px(getComputedStyle(h1).fontSize) : null,
    widestMediaPx: media.length ? Math.round(Math.max(...media)) : null,
    commonMediaPx: media.length ? Math.round(media.sort((a, b) => media.filter((w) => w === b).length - media.filter((w) => w === a).length)[0]) : null,
    canvases: document.querySelectorAll('canvas').length,
    sidewaysScroll: document.documentElement.scrollWidth > innerWidth,
  };
};

const browser = await puppeteer.launch({ executablePath: process.env.CHROME, headless: 'new' });
const out = { generatedBy: 'node metrics/src/reference_sites.mjs', measured: new Date().toISOString().slice(0, 10), sites: {} };
for (const [name, url] of Object.entries(SITES)) {
  out.sites[name] = { url };
  for (const [view, [width, height]] of Object.entries(VIEWS)) {
    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36');
    await page.setViewport({ width, height, isMobile: width < 500, hasTouch: width < 500 });
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 45000 }).catch(() => {});
    out.sites[name][view] = await page.evaluate(measure);
    await page.close();
  }
}
await browser.close();
writeFileSync('metrics/data/reference-sites.json', JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out.sites, null, 1));
