import { test, expect } from '../utils/fixtures';
import { DashboardPage } from '../pages/DashboardPage';
import { NewAccountPage } from '../pages/NewAccountPage';
import { EXISTING_CUSTOMER_ID } from '../test-data/credentials';

/**
 * newAccount.spec.ts — Tests for bank account creation.
 *
 * TypeScript benefit: `createAccount()` only accepts 'Savings' | 'Current'
 * for the account type. Passing 'saving' or 'SAVINGS' is a compile error.
 */
test.describe('New Account Creation', () => {

  test.beforeEach(async ({ authenticatedPage }) => {
    const dashboard = new DashboardPage(authenticatedPage);
    await dashboard.goToNewAccount();
  });

  test('should load the New Account form', async ({ authenticatedPage }) => {
    const accountPage = new NewAccountPage(authenticatedPage);

    await expect(accountPage.customerIdInput).toBeVisible();
    await expect(accountPage.accountTypeSelect).toBeVisible();
    await expect(accountPage.initialDepositInput).toBeVisible();
    await expect(accountPage.submitButton).toBeVisible();
  });

  test('should create a Savings account', async ({ authenticatedPage }) => {
    const accountPage = new NewAccountPage(authenticatedPage);

    // TypeScript ensures 'Savings' is valid — 'savings' would be a compile error
    await accountPage.createAccount(EXISTING_CUSTOMER_ID, 'Savings', '5000');

    expect(await accountPage.isAccountCreated()).toBe(true);

    const accountId = await accountPage.getAccountId();
    expect(accountId).toBeTruthy();
    console.log(`✅ Savings Account ID: ${accountId}`);
  });

  test('should create a Current account', async ({ authenticatedPage }) => {
    const accountPage = new NewAccountPage(authenticatedPage);

    await accountPage.createAccount(EXISTING_CUSTOMER_ID, 'Current', '10000');

    expect(await accountPage.isAccountCreated()).toBe(true);

    const amount = await accountPage.getCurrentAmount();
    expect(amount).toContain('10000');
  });

  test('should alert for invalid customer ID', async ({ authenticatedPage }) => {
    const accountPage = new NewAccountPage(authenticatedPage);

    authenticatedPage.once('dialog', async dialog => {
      expect(dialog.message()).toMatch(/not exist|invalid/i);
      await dialog.accept();
    });

    await accountPage.createAccount('00000', 'Savings', '1000');
  });

  test('should reset form fields', async ({ authenticatedPage }) => {
    const accountPage = new NewAccountPage(authenticatedPage);

    await accountPage.enterCustomerId('12345');
    await accountPage.enterInitialDeposit('5000');
    await accountPage.resetButton.click();

    await expect(accountPage.customerIdInput).toHaveValue('');
    await expect(accountPage.initialDepositInput).toHaveValue('');
  });
});
