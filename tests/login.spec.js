import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

test('rejects random credentials on the login page', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login', {
    waitUntil: 'domcontentloaded',
  });
  await page.waitForTimeout(5000);

  await expect(page.getByRole('heading', { name: 'Login Page' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Username' }).fill(`random_${randomUUID()}`);
  await page.getByRole('textbox', { name: 'Password' }).fill(`RandomPass_${randomUUID()}!`);
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  await expect(page.getByText('Your username is invalid!')).toBeVisible();
});
