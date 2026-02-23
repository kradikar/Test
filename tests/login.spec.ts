import { test, expect } from '../utils/fixtures';
import { MANAGER_ID, MANAGER_PASSWORD } from '../test-data/credentials';

/**
 * login.spec.ts — Tests for the Login page.
 *
 * Notice: no selectors, no page.locator() calls here.
 * Tests read like a specification. All DOM details live in LoginPage.ts.
 */
test.describe('Login Page', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  // ── Positive tests ────────────────────────────────────────────

  test('should display login form', async ({ loginPage }) => {
    expect(await loginPage.isOnLoginPage()).toBe(true);
    expect(await loginPage.getTitle()).toContain('Guru99 Bank');
  });

  test('should login successfully with valid credentials', async ({ loginPage, page }) => {
    await loginPage.login(MANAGER_ID, MANAGER_PASSWORD);

    await expect(page).toHaveURL(/Managerhomepage/);
    expect(await page.title()).toContain('Guru99 Bank Manager');
  });

  // ── Negative tests ────────────────────────────────────────────

  test('should alert when User ID is empty', async ({ loginPage, page }) => {
    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('User ID');
      await dialog.accept();
    });

    await loginPage.enterPassword('somepassword');
    await loginPage.clickLogin();
  });

  test('should alert when Password is empty', async ({ loginPage, page }) => {
    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('Password');
      await dialog.accept();
    });

    await loginPage.enterUserId(MANAGER_ID);
    await loginPage.clickLogin();
  });

  test('should fail with invalid credentials', async ({ loginPage, page }) => {
    page.once('dialog', async dialog => {
      expect(dialog.message()).toMatch(/User or Password is not valid/i);
      await dialog.accept();
    });

    await loginPage.login('invalid_user', 'wrong_password');
  });

  test('should remain on login page after failed attempt', async ({ loginPage, page }) => {
    page.once('dialog', async dialog => dialog.accept());

    await loginPage.login(MANAGER_ID, 'WrongPassword123');

    expect(await loginPage.isOnLoginPage()).toBe(true);
  });
});
