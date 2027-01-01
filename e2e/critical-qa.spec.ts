import { expect, test } from '@playwright/test';

// Regression for the blank-Preview report: every route must render real
// main content (an h1), never stay on the Suspense "RAMEZ…" fallback.
const routes = ['/', '/worlds/letters', '/worlds/sounds', '/worlds/words',
  '/worlds/writing', '/worlds/games', '/worlds/stories', '/worlds/listening',
  '/adults', '/not-a-route'];

test('no route stays blank: all render an h1, no console/network errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => errors.push(`failed ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  for (const path of routes) {
    await page.goto(path);
    await expect(page.locator('main h1'), path).toBeVisible();
    await expect(page.locator('.route-loading'), path).toHaveCount(0);
    const mainText = await page.locator('main').innerText();
    expect(mainText.trim().length, path).toBeGreaterThan(40);
  }
  expect(errors).toEqual([]);
});

test('letters renders content at 320px without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/worlds/letters');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('كل حرف هو مغامرة!');
  await expect(page.locator('.letter-card')).toHaveCount(28);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await page.screenshot({ path: 'docs/screenshots/letters-320.png' });
});

const letters: Array<[string, string, string]> = [
  ['ألف', 'ا', 'أسد'], ['باء', 'ب', 'بيت'], ['تاء', 'ت', 'تفاح'], ['ثاء', 'ث', 'ثعلب'],
  ['جيم', 'ج', 'جمل'], ['حاء', 'ح', 'حصان'], ['خاء', 'خ', 'خبز'], ['دال', 'د', 'دب'],
  ['ذال', 'ذ', 'ذهب'], ['راء', 'ر', 'رمان'], ['زاي', 'ز', 'زهرة'], ['سين', 'س', 'سمك'],
  ['شين', 'ش', 'شمس'], ['صاد', 'ص', 'صقر'], ['ضاد', 'ض', 'ضفدع'], ['طاء', 'ط', 'طائر'],
  ['ظاء', 'ظ', 'ظرف'], ['عين', 'ع', 'عين'], ['غين', 'غ', 'غراب'], ['فاء', 'ف', 'فيل'],
  ['قاف', 'ق', 'قمر'], ['كاف', 'ك', 'كتاب'], ['لام', 'ل', 'ليمون'], ['ميم', 'م', 'موز'],
  ['نون', 'ن', 'نجم'], ['هاء', 'ه', 'هلال'], ['واو', 'و', 'وردة'], ['ياء', 'ي', 'يد'],
];

test('all 28 letters: example label, hint, wrong then correct, progress', async ({ page }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/worlds/letters');
  await expect(page.locator('.letter-card')).toHaveCount(28);
  for (const [name, glyph, example] of letters) {
    await page.locator('.letter-card').filter({ hasText: name }).first().click();
    await expect(page.getByRole('heading', { name: `حرف ${name}` })).toBeVisible();
    // Audio button must promise the example word, never the letter name/sound.
    await expect(page.getByRole('button', { name: new RegExp(`اسمع كلمة المثال «${example}»`) })).toBeVisible();
    await expect(page.getByRole('button', { name: /اسمع اسم الحرف|اسمع صوت الحرف/ })).toHaveCount(0);
    await expect(page.getByText(new RegExp(`اسم الحرف: «${name}»`))).toBeVisible();
    await page.getByRole('button', { name: 'أحتاج تلميحًا' }).click();
    await expect(page.getByText(new RegExp(`الكلمة التي سمعتها هي «${example}»`))).toBeVisible();
    const choices = page.locator('.choice-button');
    const correct = page.locator(`.choice-button[aria-label="${glyph} ${name}"]`);
    // Wrong answer first (any choice that is not the correct one).
    const count = await choices.count();
    for (let i = 0; i < count; i += 1) {
      const label = await choices.nth(i).getAttribute('aria-label');
      if (label !== `${glyph} ${name}`) { await choices.nth(i).click(); break; }
    }
    await expect(page.getByText(/حاول مرة أخرى/)).toBeVisible();
    await correct.click();
    await expect(page.getByText(/رائع، أحسنت/)).toBeVisible();
  }
  await expect(page.getByText(/أنشطة مكتملة: 28/)).toBeVisible();
  await page.reload();
  await expect(page.getByText(/أنشطة مكتملة: 28/)).toBeVisible();
  // Language switch mid-activity keeps the selected letter and progress.
  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.getByRole('button', { name: /Beispielwort .* hören/ }).first()).toBeVisible();
  await expect(page.getByText(/Abgeschlossene Aktivitäten: 28/)).toBeVisible();
  expect(errors).toEqual([]);
});
