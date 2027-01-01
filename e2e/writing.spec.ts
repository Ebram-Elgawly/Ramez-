import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function draw(page: import('@playwright/test').Page, nth: number) {
  const canvas = page.locator('.writing-canvas').nth(nth);
  await canvas.scrollIntoViewIfNeeded();
  const box = (await canvas.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.3);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.6, { steps: 8 });
  await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.3, { steps: 8 });
  await page.mouse.up();
  return canvas;
}

test('writing: direction, trace, undo/clear, forms, form quiz, copy word, progress, German', async ({ page }) => {
  await page.goto('/worlds/writing');
  await expect(page.locator('main h1')).toContainText('اكتب الحرف');
  await expect(page.getByText(/من اليمين إلى اليسار/).first()).toBeVisible();
  await expect(page.getByText(/لا توجد قراءة آلية/)).toBeVisible();
  await expect(page.locator('.letter-card')).toHaveCount(28);
  // trace ب (default), undo removes stroke, redraw, done records progress
  const trace = page.locator('.activity').nth(1);
  const canvas = await draw(page, 0);
  await expect(canvas.locator('polyline')).toHaveCount(1);
  await trace.getByRole('button', { name: 'تراجع' }).click();
  await expect(canvas.locator('polyline')).toHaveCount(0);
  await draw(page, 0);
  await trace.getByRole('button', { name: /انتهيت/ }).click();
  await expect(trace.getByText(/كتبتها بنفسك/)).toBeVisible();
  await expect(page.locator('.progress-card')).toContainText('1 / 28');
  // forms of ب + non-connecting rule; switch to ا shows never-connects-forward
  await expect(page.getByText(/يتصل بالحرف الذي قبله والذي بعده/)).toBeVisible();
  await page.locator('.letter-card').first().click();
  await expect(page.getByText(/لا يتصل بالحرف الذي بعده أبدًا/)).toBeVisible();
  await expect(page.getByText(/الحروف الستة/)).toBeVisible();
  // form quiz: round 0 target letters[4]=ج medial ـجـ
  const quiz = page.locator('.activity').nth(3);
  await quiz.getByRole('button', { name: /جيم/ }).click();
  await expect(quiz.getByText(/رائع/)).toBeVisible();
  // copy word: discover pool round0 = pool[2]; draw and finish
  const copy = page.locator('.activity').nth(4);
  await draw(page, 1);
  await copy.getByRole('button', { name: /كتبت الكلمة/ }).click();
  await expect(copy.getByText(/كتبتها بنفسك/)).toBeVisible();
  // progress persists after reload
  await page.reload();
  await expect(page.locator('main h1')).toContainText('اكتب الحرف');
  await expect(page.locator('.progress-card')).toContainText('1 / 28');
  // German LTR
  await page.getByRole('button', { name: /Deutsch/ }).click();
  await expect(page.locator('main h1')).toContainText('Schreibwerkstatt');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
});

test('writing: 320px no overflow, axe clean', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/worlds/writing');
  await expect(page.locator('main h1')).toContainText('اكتب الحرف');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
  await page.screenshot({ path: '../ramez-writing-320.png', fullPage: false });
});
