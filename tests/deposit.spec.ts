import { test, expect } from '../utils/fixtures';
import { DashboardPage } from '../pages/DashboardPage';
import { DepositPage } from '../pages/DepositPage';
import { EXISTING_ACCOUNT_NO } from '../test-data/credentials';

/**
 * deposit.spec.ts — Tests for the Deposit screen.
 */
test.describe('Deposit Functionality', () => {

  test.beforeEach(async ({ authenticatedPage }) => {
    const dashboard = new DashboardPage(authenticatedPage);
    await dashboard.goToDeposit();
  });

  test('should load the Deposit form', async ({ authenticatedPage }) => {
    const depositPage = new DepositPage(authenticatedPage);

    await expect(depositPage.accountNumberInput).toBeVisible();
    await expect(depositPage.amountInput).toBeVisible();
    await expect(depositPage.descriptionInput).toBeVisible();
    await expect(depositPage.submitButton).toBeVisible();
  });

  test('should complete a deposit successfully', async ({ authenticatedPage }) => {
    const depositPage = new DepositPage(authenticatedPage);

    await depositPage.makeDeposit(EXISTING_ACCOUNT_NO, '1000', 'Playwright TS deposit');

    expect(await depositPage.isDepositSuccessful()).toBe(true);

    const txId = await depositPage.getTransactionId();
    expect(txId).toBeTruthy();
    console.log(`✅ Transaction ID: ${txId}`);

    const balance = await depositPage.getCurrentBalance();
    expect(balance).toBeTruthy();
    console.log(`💰 Balance: ${balance}`);
  });

  test('should alert when account number is empty', async ({ authenticatedPage }) => {
    const depositPage = new DepositPage(authenticatedPage);

    authenticatedPage.once('dialog', async dialog => {
      expect(dialog.message()).toMatch(/Account Number/i);
      await dialog.accept();
    });

    await depositPage.makeDeposit('', '1000', 'Test');
  });

  test('should alert when amount is empty', async ({ authenticatedPage }) => {
    const depositPage = new DepositPage(authenticatedPage);

    authenticatedPage.once('dialog', async dialog => {
      expect(dialog.message()).toMatch(/Amount/i);
      await dialog.accept();
    });

    await depositPage.makeDeposit(EXISTING_ACCOUNT_NO, '', 'Test');
  });

  test('should reject non-numeric amount', async ({ authenticatedPage }) => {
    const depositPage = new DepositPage(authenticatedPage);

    authenticatedPage.once('dialog', async dialog => dialog.accept());

    await depositPage.accountNumberInput.fill(EXISTING_ACCOUNT_NO);
    await depositPage.amountInput.fill('abc');
    await depositPage.descriptionInput.fill('Test');

    // Non-numeric input should be rejected by the field
    const value = await depositPage.amountInput.inputValue();
    expect(value).toBe('');
  });

  test('should alert for invalid account number', async ({ authenticatedPage }) => {
    const depositPage = new DepositPage(authenticatedPage);

    authenticatedPage.once('dialog', async dialog => dialog.accept());

    await depositPage.makeDeposit('000000', '500', 'Invalid account test');
  });
});
