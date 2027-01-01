import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('stories world: 28 stories, reader, count-the-letter', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/worlds/stories');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('كل حرف له حكايته! 📖');
  await expect(page.locator('.letter-card')).toHaveCount(28);
  await expect(page.getByText(/قِصَّةُ حَرْفِ الأَلِفِ/)).toBeVisible();
  await page.locator('.letter-card').nth(1).click();
  await expect(page.getByText(/قِصَّةُ حَرْفِ الْبَاءِ/)).toBeVisible();
  await page.getByLabel(/كم مرة ظهر/).fill('1');
  await page.getByRole('button', { name: 'تحقق' }).click();
  await expect(page.getByText(/محاولة جميلة|رائع، أحسنت/)).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

test('listening world: dictation, weekend builder, self-introduction', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/worlds/listening');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('محطة الاستماع');
  await expect(page.getByRole('heading', { name: /فَرِيقُ الْإِمْلَاءِ/ })).toBeVisible();
  await page.getByLabel(/الطفل 1 يكتب هنا/).fill('أنا أحب أمي');
  await page.getByRole('button', { name: /أظهر الجملة وتحقق/ }).click();
  await expect(page.getByText(/Ich liebe meine Mutter/)).toBeVisible();
  await expect(page.getByText(/رائع، أحسنت/)).toBeVisible();
  await page.getByRole('button', { name: 'أضف إلى قصتي' }).first().click();
  await expect(page.getByText(/1 جمل/)).toBeVisible();
  await page.getByLabel(/اُكْتُبِ اسْمَكَ/).fill('رامي');
  await expect(page.getByText('أَنَا رامي.')).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});

test('stories and listening have no serious axe violations', async ({ page }) => {
  for (const path of ['/worlds/stories', '/worlds/listening']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious, path).toEqual([]);
  }
});
