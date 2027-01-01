import { expect, test } from '@playwright/test';

// QA regression tests (2027-01-01 tester pass): each test pins a bug that
// was reproduced by actually playing the games.

test('paused catch game cannot score', async ({ page }) => {
  await page.goto('/worlds/games-city/crocodile');
  await page.getByTestId('catch-start').click();
  await page.getByTestId('catch-pause').click();
  const bird = page.locator('[data-testid="catch-bird"][data-correct="true"]').first();
  await expect(bird).toBeDisabled();
  await expect(page.getByTestId('catch-score')).toContainText('0 / 10');
});

test('heroes double click counts one shot', async ({ page }) => {
  await page.goto('/worlds/games-city/heroes');
  await page.getByRole('button', { name: 'ب باء' }).click();
  await page.getByRole('button', { name: /ابدأ التسديد/ }).click();
  await page.locator('.heroes-arena button').first().dblclick();
  await page.waitForTimeout(300);
  await expect(page.locator('body')).toContainText('تبقّى 9 كرات');
});

test('flags letters are shuffled and guide does not reveal the country', async ({ page }) => {
  await page.goto('/worlds/games-city/flags');
  const labels = await page.locator('.choice-grid button').evaluateAll(
    (els) => els.map((e) => e.getAttribute('aria-label')));
  expect(labels.join('')).not.toBe('مصر');
  await expect(page.locator('.writing-guide')).toHaveText('');
  await expect(page.locator('body')).toContainText('1 / 23');
});

test('name wheel cannot be cleared mid-spin and empty prepare explains', async ({ page }) => {
  await page.goto('/worlds/games-city/name-wheel');
  await page.getByRole('button', { name: /جهّز العجلة/ }).click();
  await expect(page.locator('body')).toContainText('اكتب اسمًا واحدًا على الأقل');
  await page.locator('textarea').fill('سارة\nعمر\nليلى');
  await page.getByRole('button', { name: /جهّز العجلة/ }).click();
  await page.getByRole('button', { name: /لف العجلة/ }).click();
  await expect(page.getByRole('button', { name: /امسح الأسماء/ })).toBeDisabled();
});

test('dictation empty check does not reveal the sentence', async ({ page }) => {
  await page.goto('/worlds/games-city/dictation');
  await page.getByRole('button', { name: /أظهر الجملة/ }).click();
  await expect(page.locator('body')).toContainText('اكتبوا الجملة أولًا');
  await expect(page.locator('.story-line')).toHaveCount(0);
});

test('picture letter locks after the correct answer', async ({ page }) => {
  await page.goto('/worlds/games-city/picture-letter');
  const options = page.locator('.choice-grid button');
  await page.getByRole('button', { name: 'ب', exact: true }).click();
  await expect(page.locator('body')).toContainText('اضغط مرة أخرى');
  await page.getByRole('button', { name: 'ب', exact: true }).click();
  await page.waitForTimeout(300);
  await expect(options.first()).toBeDisabled();
  await expect(page.locator('body')).toContainText('أحسنت!');
});

test('games world next-round only affects its own game', async ({ page }) => {
  await page.goto('/worlds/games');
  const before = await page.locator('#game-find').innerText();
  await page.locator('#game-puzzle').getByRole('button', { name: /جولة جديدة/ }).click();
  await page.waitForTimeout(300);
  const after = await page.locator('#game-find').innerText();
  expect(after.match(/ابحث عن حرف «(.)»/)?.[1]).toBe(before.match(/ابحث عن حرف «(.)»/)?.[1]);
});

test('stories empty guess gives feedback', async ({ page }) => {
  await page.goto('/worlds/stories');
  await page.getByRole('button', { name: 'تحقق' }).click();
  await expect(page.locator('body')).toContainText('اكتب عددًا أولًا');
});
