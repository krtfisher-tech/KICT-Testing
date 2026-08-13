const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://kbc-staging-358924862.eu-west-2.elb.amazonaws.com/contact', { waitUntil: 'domcontentloaded' });
  const dialog = await page.$('[role="dialog"]');
  console.log('dialog=', !!dialog);
  if (dialog) {
    console.log('dialog aria-label=', await dialog.getAttribute('aria-label'));
    console.log('dialog text=', await dialog.innerText());
  }
  const checkbox = await page.$('input[type="checkbox"]');
  console.log('checkbox exists=', !!checkbox);
  if (checkbox) {
    console.log('checkbox visible=', await checkbox.isVisible());
    console.log('checkbox bounding box=', await checkbox.boundingBox());
    console.log('checkbox attributes=', await checkbox.evaluate(el => ({id: el.id, className: el.className, name: el.name, type: el.type, value: el.value})));
  }
  const intercepting = await page.$$eval('*', els =>
    els
      .filter(el => {
        const style = window.getComputedStyle(el);
        return style.pointerEvents === 'none' || style.pointerEvents === 'auto';
      })
      .slice(0, 20)
      .map(el => ({
        tag: el.tagName,
        id: el.id,
        classes: el.className,
        role: el.getAttribute('role'),
        ariaLabel: el.getAttribute('aria-label'),
        pointerEvents: window.getComputedStyle(el).pointerEvents,
      }))
  );
  console.log('intercepting top elements:', JSON.stringify(intercepting, null, 2));
  await page.screenshot({ path: 'contact-page.png', fullPage: true });
  console.log('screenshot saved to contact-page.png');
  await browser.close();
})();