const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
async function capture(page, name) {
  if (!process.env.DEMO_DIR) return;
  fs.mkdirSync(process.env.DEMO_DIR, { recursive: true });
  await page.screenshot({ path: path.join(process.env.DEMO_DIR, name + '.png') });
}
test('örnek PDF oluşturur ve sayfalar arasında geçer', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#emptySampleBtn')).toBeVisible();
  await capture(page, '01-baslangic');
  await page.locator('#emptySampleBtn').click();
  await expect(page.locator('#pageCounter')).toHaveText('1/2', { timeout: 35000 });
  await capture(page, '02-ilk-sayfa');
  await page.locator('#btnNext').click();
  await expect(page.locator('#pageCounter')).toHaveText('2/2');
  await capture(page, '03-ikinci-sayfa');
  await page.locator('#btnPrev').click();
  await expect(page.locator('#pageCounter')).toHaveText('1/2');
});

test('belge yakınlaştırma düzeyini değiştirir', async ({ page }) => {
  await page.goto('/');
  await page.locator('#emptySampleBtn').click();
  await expect(page.locator('#pageCounter')).toHaveText('1/2', { timeout: 35000 });
  const zoom = page.locator('#zoomLabel');
  const before = await zoom.textContent();
  await page.locator('#btnZoomIn').click();
  await expect(zoom).not.toHaveText(before);
  await page.locator('#btnZoomOut').click();
  await expect(zoom).toHaveText(before);
});
