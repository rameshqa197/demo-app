import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto("http://localhost:4200/pages/forms/layouts")
  await page.getByRole('textbox', { name: 'Email address' }).fill("testing@gmail.com")
});