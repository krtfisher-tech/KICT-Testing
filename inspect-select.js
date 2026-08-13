const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://kbc-staging-358924862.eu-west-2.elb.amazonaws.com/contact', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  const selects = await page.$$eval('select', els => els.map(el => ({ outerHTML: el.outerHTML, name: el.name, id: el.id, className: el.className, role: el.getAttribute('role'), ariaLabel: el.getAttribute('aria-label') })));
  const combos = await page.$$eval('[role="combobox"]', els => els.map(el => ({ outerHTML: el.outerHTML, role: el.getAttribute('role'), ariaLabel: el.getAttribute('aria-label'), tag: el.tagName, name: el.getAttribute('name'), id: el.id, className: el.className })));
  const options = await page.$$eval('select option', els => els.map(el => ({ value: el.value, text: el.innerText, selected: el.selected })));
  const labels = await page.$$eval('label', els => els.map(el => ({ outerHTML: el.outerHTML, text: el.innerText.trim().slice(0, 80) })));
  console.log('selects:', JSON.stringify(selects, null, 2));
  console.log('combos:', JSON.stringify(combos, null, 2));
  console.log('options:', JSON.stringify(options, null, 2));
  console.log('labels matching subject/combobox:', JSON.stringify(labels.filter(l => /subject|choose|select/i.test(l.text)), null, 2));
  await page.screenshot({ path: 'contact-select-inspect.png', fullPage: true });
  await browser.close();
})();