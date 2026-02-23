import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('Valid Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('student', 'Password123');

  await expect(page.locator('.post-title')).toHaveText('Logged In Successfully');
});