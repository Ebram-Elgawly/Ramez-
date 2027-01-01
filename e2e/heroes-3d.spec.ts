import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function openHeroes(page: import('@playwright/test').Page) {
  await page.setViewportSize({ width: 900, height: 760 });
  await page.goto('/worlds/games-city/heroes');
  await page.locator('.heroes-letter-card').first().click();
  await page.getByRole('button', { name: /ابدأ التسديد/ }).click();
  await expect(page.getByTestId('heroes-3d-canvas')).toBeVisible();
  await page.waitForTimeout(900);
}

test('heroes 3d: mouse drag aims with power and shoots the ball', async ({ page }) => {
  test.setTimeout(120_000);
  await openHeroes(page);
  const stage = page.getByTestId('heroes-3d');
  await expect(stage).toHaveAttribute('data-ball-state', 'ready');
  await page.getByTestId('heroes-3d-canvas').scrollIntoViewIfNeeded();
  const box = (await page.getByTestId('heroes-3d-canvas').boundingBox())!;
  // Ball sits lower-centre-right of the scene.
  const startX = box.x + box.width * 0.60;
  const startY = box.y + box.height * 0.83;
  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(startX - box.width * 0.1, startY - box.height * 0.34, { steps: 6 });
  await expect(stage).toHaveAttribute('data-ball-state', 'aiming');
  const power = await page.getByTestId('heroes-power').evaluate((el) => (el as HTMLElement).style.width);
  expect(parseInt(power)).toBeGreaterThan(15);
  await page.mouse.up();
  await expect(stage).toHaveAttribute('data-ball-state', 'flying');
  // Physics resolves the shot one way or another.
  await expect.poll(async () => stage.getAttribute('data-last-result'), { timeout: 9000 })
    .toMatch(/correct|wrong|miss/);
});

test('heroes 3d: goal button shoots into that goal; axe clean', async ({ page }) => {
  test.setTimeout(120_000);
  await openHeroes(page);
  const stage = page.getByTestId('heroes-3d');
  await page.locator('[data-goal-key]').first().click();
  await expect(stage).toHaveAttribute('data-ball-state', 'flying');
  await expect.poll(async () => stage.getAttribute('data-last-result'), { timeout: 9000 })
    .toMatch(/correct|wrong/);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''))).toEqual([]);
});

test('heroes 3d: jersey shows hero name with chosen letter and updates', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 900, height: 760 });
  await page.goto('/worlds/games-city/heroes');
  const samples = [
    { index: 2, letter: 'ت', word: 'تامر', number: '3' },
    { index: 9, letter: 'ر', word: 'رامز', number: '10' },
    { index: 27, letter: 'ي', word: 'ياسمين', number: '28' },
  ];
  for (const [i, sample] of samples.entries()) {
    if (i > 0) await page.getByRole('button', { name: /اختر حرفًا آخر/ }).last().click();
    await page.locator('.heroes-letter-card').nth(sample.index).click();
    await expect(page.getByText(`اسم «${sample.word}»`)).toBeVisible();
    await page.getByRole('button', { name: /ابدأ التسديد/ }).click();
    const stage = page.getByTestId('heroes-3d');
    await expect(stage).toHaveAttribute('data-jersey-letter', sample.letter);
    await expect(stage).toHaveAttribute('data-jersey-word', sample.word);
    await expect(stage).toHaveAttribute('data-jersey-number', sample.number);
    await expect(page.getByTestId('heroes-3d-canvas')).toBeVisible();
  }
});

test('heroes 3d: applause on correct goal, wrong buzz on wrong goal, mute silences', async ({ page }) => {
  test.setTimeout(120_000);
  // Count WebAudio node starts so the test proves sounds really play.
  await page.addInitScript(() => {
    const w = window as unknown as { __audioStarts: number };
    w.__audioStarts = 0;
    const AC = window.AudioContext;
    if (AC) {
      const origBuffer = AC.prototype.createBufferSource;
      AC.prototype.createBufferSource = function (...args: []) {
        const node = origBuffer.apply(this, args);
        const start = node.start.bind(node);
        node.start = (...a: [number?, number?, number?]) => { w.__audioStarts++; return start(...a); };
        return node;
      };
      const origOsc = AC.prototype.createOscillator;
      AC.prototype.createOscillator = function (...args: []) {
        const node = origOsc.apply(this, args);
        const start = node.start.bind(node);
        node.start = (...a: [number?]) => { w.__audioStarts++; return start(...a); };
        return node;
      };
    }
  });
  await openHeroes(page);
  const arena = page.locator('.heroes-arena');
  const audioStarts = () => page.evaluate(() => (window as unknown as { __audioStarts: number }).__audioStarts);
  const shootGoal = async (correct: boolean) => {
    const target = (await page.locator('.word-prompt').innerText()).trim();
    const buttons = page.locator('[data-goal-key]');
    const count = await buttons.count();
    for (let i = 0; i < count; i++) {
      const form = (await buttons.nth(i).locator('strong').innerText()).trim();
      if ((form === target) === correct) { await buttons.nth(i).click(); return; }
    }
    throw new Error('goal button not found');
  };

  await shootGoal(true);
  await expect.poll(async () => arena.getAttribute('data-hero-sound'), { timeout: 9000 }).toBe('cheer');
  await expect(arena).toHaveAttribute('data-hero-sound-count', '1');
  expect(await audioStarts()).toBeGreaterThan(10); // layered claps + cheer

  await expect.poll(async () => page.locator('[data-goal-key]').first().isEnabled(), { timeout: 9000 }).toBe(true);
  const beforeWrong = await audioStarts();
  await shootGoal(false);
  await expect.poll(async () => arena.getAttribute('data-hero-sound'), { timeout: 9000 }).toBe('wrong');
  await expect(arena).toHaveAttribute('data-hero-sound-count', '2');
  expect(await audioStarts()).toBeGreaterThan(beforeWrong);

  // Muted: no new cue and no new audio nodes.
  await expect.poll(async () => page.locator('[data-goal-key]').first().isEnabled(), { timeout: 9000 }).toBe(true);
  await page.getByTestId('heroes-sound').click();
  const beforeMute = await audioStarts();
  await shootGoal(true);
  await expect.poll(async () => page.getByTestId('heroes-3d').getAttribute('data-last-result'), { timeout: 9000 }).toBe('correct');
  await page.waitForTimeout(400);
  await expect(arena).toHaveAttribute('data-hero-sound-count', '2');
  expect(await audioStarts()).toBe(beforeMute);
});

test('heroes 3d: iPhone tap unlocks audio inside the gesture', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/worlds/games-city/heroes');
  await page.locator('.heroes-letter-card').first().click();
  await page.getByRole('button', { name: /ابدأ التسديد/ }).click();
  await expect(page.getByTestId('heroes-3d-canvas')).toBeVisible();
  // Unlock must have happened synchronously in the tap gesture (iOS rule),
  // so the context is running before any result sound is due.
  await expect(page.getByTestId('heroes-sound')).toHaveAttribute('data-audio-ready', 'true', { timeout: 5000 });
  await page.waitForTimeout(900);
  await page.locator('[data-goal-key]').first().click();
  await expect.poll(async () => page.locator('.heroes-arena').getAttribute('data-hero-sound'), { timeout: 9000 })
    .toMatch(/cheer|wrong/);
});
