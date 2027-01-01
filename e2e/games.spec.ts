import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('games: menu, find, puzzle, memory, listen, adventure, sentence, progress, German', async ({ page }) => {
  await page.goto('/worlds/games');
  await expect(page.locator('main h1')).toContainText('الألعاب');
  await expect(page.locator('.game-card')).toHaveCount(6);
  await expect(page.getByRole('link', { name: 'ابدأ اللعب' })).toHaveCount(6);

  // A Find the Letter: round 0 target ب, wrong then correct
  const find = page.locator('#game-find .activity');
  await expect(find).toContainText('ابحث عن حرف');
  const findButtons = find.locator('.choice-button');
  await expect(findButtons).toHaveCount(6);
  await findButtons.filter({ hasNotText: /^ب$/ }).first().click();
  await expect(find.getByText(/محاولة جميلة/)).toBeVisible();
  await find.getByRole('button', { name: 'ب باء' }).click();
  await expect(find.getByText(/وجدت حرف/)).toBeVisible();

  // B Word Puzzle: discover instruction names the word; build it RTL
  const puzzle = page.locator('#game-puzzle .activity');
  const instruction = await puzzle.locator('.activity__instruction').innerText();
  const word = instruction.match(/«(.+?)»/)![1]!;
  for (const ch of [...word]) {
    await puzzle.locator('.choice-button:not([disabled])').filter({ hasText: new RegExp(`^${ch}$`) }).first().click();
  }
  await expect(puzzle.getByText(/حللت اللغز/)).toBeVisible();

  // C Memory: 3 pairs discover = 6 cards; flip two, restart resets
  const memory = page.locator('#game-memory .activity');
  await expect(memory.locator('.memory-card')).toHaveCount(6);
  await memory.locator('.memory-card').nth(0).click();
  await expect(memory.locator('.memory-card').nth(0)).toHaveAttribute('data-open', 'true');
  await memory.getByRole('button', { name: 'العب من جديد' }).click();
  await expect(memory).toContainText('0 / 3');

  // D Listen and Catch: hint gives German meaning, emoji choice carries it
  const listen = page.locator('#game-listen .activity');
  await listen.getByRole('button', { name: /اسمع الكلمة/ }).click();
  await listen.getByRole('button', { name: 'أحتاج تلميحًا' }).click();
  const hint = await listen.locator('.hint').innerText();
  const meaning = hint.replace('الكلمة تعني ', '').replace('.', '').trim();
  await listen.locator(`.choice-button[aria-label$=" ${meaning}"]`).click();
  await expect(listen.getByText(/رائع/)).toBeVisible();

  // E Letter Adventure: five stations unlock in order (round 0)
  const adv = page.locator('#game-adventure .activity');
  await expect(adv.locator('.adventure-map li')).toHaveCount(5);
  await adv.getByRole('button', { name: 'ب باء' }).click();
  await adv.getByRole('button', { name: /المحطة التالية/ }).click();
  await adv.locator('.choice-button[aria-label="دب Bär"]').click();
  await adv.getByRole('button', { name: /المحطة التالية/ }).click();
  await adv.getByRole('button', { name: 'صقر', exact: true }).click();
  await adv.getByRole('button', { name: /المحطة التالية/ }).click();
  await adv.getByRole('button', { name: 'Elefant', exact: true }).click();
  await adv.getByRole('button', { name: /المحطة التالية/ }).click();
  await adv.getByRole('button', { name: 'ه هاء' }).click();
  await adv.getByRole('button', { name: /أنهِ المغامرة/ }).click();
  await expect(adv.getByText(/أكملت محطات المغامرة الخمس/)).toBeVisible();

  // F Build the Sentence: round 0 discover = أنا أحب التفاح
  const sentence = page.locator('#game-sentence .activity');
  for (const token of ['أنا', 'أحب', 'التفاح']) {
    await sentence.getByRole('button', { name: token, exact: true }).click();
  }
  await expect(sentence.getByText(/كوّنت الجملة/)).toBeVisible();

  // progress persists after reload; German LTR
  await page.reload();
  await expect(page.locator('main h1')).toContainText('الألعاب');
  await expect(page.locator('.progress-card')).toContainText(/^[1-6] \/ 6/);
  await page.getByRole('button', { name: /Deutsch/ }).click();
  await expect(page.locator('main h1')).toContainText('Spielestadt');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.getByText('Finde den Buchstaben').first()).toBeVisible();
});

test('games: 320px no overflow, axe clean', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/worlds/games');
  await expect(page.locator('main h1')).toContainText('الألعاب');
  await expect(page.locator('.game-card')).toHaveCount(6);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
  await page.screenshot({ path: '../ramez-games-320.png', fullPage: false });
});
