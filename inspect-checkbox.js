const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://kbc-staging-358924862.eu-west-2.elb.amazonaws.com/contact', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  const checkbox = await page.$('input[type="checkbox"]');
  if (!checkbox) {
    console.log('Checkbox not found');
    await browser.close();
    return;
  }
  const parent = await checkbox.evaluate(el => el.parentElement?.outerHTML);
  const label = await checkbox.evaluate(el => {
    const labelEl = el.closest('label');
    return labelEl ? labelEl.outerHTML : null;
  });
  const textLabel = await checkbox.evaluate(el => {
    const labelEl = el.closest('label');
    return labelEl ? labelEl.innerText.trim() : null;
  });
  console.log('parent:', parent);
  console.log('label:', label);
  console.log('label text:', textLabel);
  console.log('checkbox class:', await checkbox.evaluate(el => el.className));
  console.log('checkbox bbox:', await checkbox.boundingBox());
  await page.screenshot({ path: 'contact-checkbox-html.png', fullPage: true });
  console.log('screenshot saved: contact-checkbox-html.png');
  await browser.close();
})();