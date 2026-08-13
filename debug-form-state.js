const { chromium } = require('playwright');
(async () => {
  const url = 'http://kbc-staging-358924862.eu-west-2.elb.amazonaws.com/contact';
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1000);
  await page.fill('input[placeholder="Jane Doe"]', 'KBC Test User').catch(() => {});
  await page.fill('input[placeholder="yourname@company.com"]', 'krt.fisher@gmail.com').catch(() => {});
  await page.fill('input[placeholder="Your organisation"]', 'KBC Test Organisation').catch(() => {});
  const hasSelect = await page.$('select');
  if (hasSelect) {
    await page.selectOption('select', { label: 'General enquiry' }).catch(() => {});
    await page.evaluate(() => { const sel = document.querySelector('select'); if (sel) sel.dispatchEvent(new Event('change', { bubbles: true })); });
  }
  await page.fill('textarea[placeholder="Type your message…"]', 'This is a non-submitting validation test.').catch(() => {});
  await page.evaluate(() => {
    const inputs = [
      document.querySelector('input[placeholder="Jane Doe"]'),
      document.querySelector('input[placeholder="yourname@company.com"]'),
      document.querySelector('input[placeholder="Your organisation"]'),
      document.querySelector('textarea[placeholder="Type your message…"]')
    ];
    for (const el of inputs) {
      if (el) { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
    }
    const cb = document.querySelector('input[type="checkbox"]');
    if (cb) { cb.checked = true; cb.dispatchEvent(new Event('input', { bubbles: true })); cb.dispatchEvent(new Event('change', { bubbles: true })); }
  });
  await page.waitForTimeout(500);
  const sendDisabled = await page.$$eval('button', btns => {
    const b = btns.find(x => (x.innerText || '').trim().includes('Send Enquiry'));
    return b ? b.disabled : null;
  });
  const formValidity = await page.evaluate(() => {
    const f = document.querySelector('form');
    return f ? f.checkValidity() : null;
  });
  const values = await page.evaluate(() => ({
    name: (document.querySelector('input[placeholder="Jane Doe"]') && document.querySelector('input[placeholder="Jane Doe"]').value) || null,
    email: (document.querySelector('input[placeholder="yourname@company.com"]') && document.querySelector('input[placeholder="yourname@company.com"]').value) || null,
    org: (document.querySelector('input[placeholder="Your organisation"]') && document.querySelector('input[placeholder="Your organisation"]').value) || null,
    message: (document.querySelector('textarea[placeholder="Type your message…"]') && document.querySelector('textarea[placeholder="Type your message…"]').value) || null,
    checkbox: !!(document.querySelector('input[type="checkbox"]') && document.querySelector('input[type="checkbox"]').checked),
  }));
  console.log({ sendDisabled, formValidity, values });
  await page.screenshot({ path: 'debug-form-state.png', fullPage: true });
  await browser.close();
})();