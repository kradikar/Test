import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { NewCustomerPage } from '../pages/NewCustomerPage';
import { NewAccountPage } from '../pages/NewAccountPage';
import { DepositPage } from '../pages/DepositPage';
import { MANAGER_ID, MANAGER_PASSWORD } from '../test-data/credentials';

/**
 * Fixture type declaration.
 *
 * TypeScript requires you to declare the shape of your custom fixtures
 * so that `test('name', async ({ myFixture }) => {...})` is fully typed.
 * Your IDE will autocomplete fixture names and their types automatically.
 */
type BankingFixtures = {
  loginPage: LoginPage;
  dashboard: DashboardPage;
  newCustomerPage: NewCustomerPage;
  newAccountPage: NewAccountPage;
  depositPage: DepositPage;

  /**
   * Special fixture: provides a Page that is already authenticated.
   * Tests using this skip the login step entirely.
   *
   * Usage:
   *   test('my test', async ({ authenticatedPage }) => { ... })
   */
  authenticatedPage: Page;
};

/**
 * Extend Playwright's base `test` with our custom fixtures.
 * Export this `test` instead of the default one everywhere.
 */
export const test = base.extend<BankingFixtures>({
  // Each fixture receives { page } from Playwright and `use` to inject it
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboard: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  newCustomerPage: async ({ page }, use) => {
    await use(new NewCustomerPage(page));
  },

  newAccountPage: async ({ page }, use) => {
    await use(new NewAccountPage(page));
  },

  depositPage: async ({ page }, use) => {
    await use(new DepositPage(page));
  },

  /**
   * authenticatedPage — logs in, then hands over the Page.
   * No teardown needed; the browser context is cleared after each test.
   */
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(MANAGER_ID, MANAGER_PASSWORD);
    await page.waitForURL('**/Managerhomepage.php');
    await use(page); // test runs here, already logged in
  },
});

export { expect } from '@playwright/test';
