import { expect, test } from '@playwright/test';
test('letters world: 28 letters, audio, activity feedback, progress', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/worlds/letters');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('كل حرف هو مغامرة!');
  await expect(page.locator('.letter-card')).toHaveCount(28);
  await page.locator('.letter-card').filter({ hasText: 'تاء' }).first().click();
  await expect(page.getByText('تفاح', { exact: true })).toBeVisible();
  await expect(page.getByText(/استمع إلى كلمة المثال/)).toBeVisible();
  await expect(page.getByRole('button', { name: /اسمع اسم الحرف/ })).toHaveCount(0);
  await page.getByRole('button', { name: /اسمع كلمة المثال «تفاح»/ }).click();
  await page.locator('.choice-button').filter({ hasText: 'ت' }).first().click();
  await expect(page.getByText(/رائع، أحسنت/)).toBeVisible();
  await expect(page.getByText(/أنشطة مكتملة: 1/)).toBeVisible();
  await page.reload();
  await expect(page.getByText(/أنشطة مكتملة: 1/)).toBeVisible();
  expect(errors).toEqual([]);
});
test('letters mobile and desktop screenshots, no overflow', async ({ page }) => {
  for (const vp of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(vp); await page.goto('/worlds/letters');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('كل حرف هو مغامرة!');
    await expect(page.locator('.letter-card')).toHaveCount(28);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    await page.screenshot({ path: `docs/screenshots/letters-${vp.width}.png`, fullPage: true });
  }
});
