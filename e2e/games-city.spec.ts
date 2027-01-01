import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const FOLDERS = [
  'crocodile', 'duck', 'fox', 'animal-garden', 'heroes', 'word-search',
  'dictation', 'picture-letter', 'weekend', 'who-am-i', 'guesser',
  'flags', 'name-wheel', 'words-from-letters', 'build-word',
];

test('games city index: every game is its own folder route, crocodile first', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('/');
  await page.getByRole('link', { name: 'مدينة الألعاب' }).first().click();
  await expect(page).toHaveURL(/\/worlds\/games-city$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('هَيَّا نَلْعَب');

  // 15 folder cards, each linking to its own /worlds/games-city/<slug> route.
  const playLinks = page.getByTestId('game-folder-card');
  await expect(playLinks).toHaveCount(FOLDERS.length);
  const hrefs = await playLinks.evaluateAll((els) => els.map((el) => el.getAttribute('href')));
  expect(hrefs).toEqual(FOLDERS.map((slug) => `/worlds/games-city/${slug}`));

  for (const title of ['التمساح وصيد الحروف', 'البطة وصيد حرف الباء', 'الثعلب وصيد حرف الثاء', 'حديقة الحيوانات والحروف', 'أبطال الحروف']) {
    await expect(page.getByText(title, { exact: true })).toBeVisible();
  }

  // Crocodile folder: only that game, back link to the city, no other games.
  await page.getByTestId('game-folder-card').first().click();
  await expect(page).toHaveURL(/\/worlds\/games-city\/crocodile$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('التمساح وصيد الحروف');
  await expect(page.getByText(/ساعد التمساح في اصطياد 10 طيور تحمل أشكال حرف التاء/)).toBeVisible();
  await expect(page.getByTestId('catch-scene')).toBeVisible();
  await expect(page.getByRole('heading', { name: /أبطال الحروف/ })).toHaveCount(0);
  await expect(page.getByRole('link', { name: /مدينة الألعاب/ }).first()).toBeVisible();

  // Duck / fox folders preset الباء / الثاء.
  await page.goto('/worlds/games-city/duck');
  await expect(page.getByText(/ساعد البطة في اصطياد 10 طيور تحمل أشكال حرف الباء/)).toBeVisible();
  await page.goto('/worlds/games-city/fox');
  await expect(page.getByText(/ساعد الثعلب في اصطياد 10 طيور تحمل أشكال حرف الثاء/)).toBeVisible();

  // Animal garden folder keeps the 28-animal selector.
  await page.goto('/worlds/games-city/animal-garden');
  await expect(page.getByRole('button', { name: /التمساح وحرف التاء/ })).toBeVisible();

  // Sample other folders open standalone with a back link.
  for (const [slug, heading] of [
    ['heroes', /أبطال الحروف/], ['guesser', /الكلمات/],
    ['dictation', /فريق الإملاء|فَرِيقُ الْإِمْلَاءِ/], ['name-wheel', /عجلة الأسماء/],
  ] as const) {
    await page.goto(`/worlds/games-city/${slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading);
    await expect(page.getByRole('link', { name: /كل ألعاب مدينة الألعاب/ })).toBeVisible();
  }

  // Legacy long page still works for old links.
  await page.goto('/worlds/legacy-activities?letter=ت#animal-catch');
  await expect(page.getByRole('heading', { name: /حديقة الحيوانات والحروف/ })).toBeVisible();

  expect(errors).toEqual([]);
});

test('games city and a game folder have no serious axe violations', async ({ page }) => {
  await page.goto('/worlds/games-city');
  let results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
  await page.goto('/worlds/games-city/crocodile');
  await page.getByTestId('catch-start').click();
  await page.getByTestId('catch-scene').scrollIntoViewIfNeeded();
  results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
});
