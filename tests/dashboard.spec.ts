import { test, expect } from '../utils/fixtures';
import { DashboardPage } from '../pages/DashboardPage';

/**
 * dashboard.spec.ts — Tests for the Manager Dashboard.
 *
 * Uses the `authenticatedPage` fixture — every test here starts
 * already logged in, with zero login boilerplate.
 */
test.describe('Manager Dashboard', () => {

  test('should display welcome message', async ({ authenticatedPage }) => {
    const dashboard = new DashboardPage(authenticatedPage);

    expect(await dashboard.isLoaded()).toBe(true);
    expect(await dashboard.getWelcomeMessage()).toContain("Welcome To Manager's Page");
  });

  test('should display Manager ID', async ({ authenticatedPage }) => {
    const dashboard = new DashboardPage(authenticatedPage);

    const managerId = await dashboard.getManagerId();
    expect(managerId?.trim().length).toBeGreaterThan(0);
  });

  test('should navigate to New Customer page', async ({ authenticatedPage }) => {
    const dashboard = new DashboardPage(authenticatedPage);
    await dashboard.goToNewCustomer();
    await expect(authenticatedPage).toHaveURL(/addcustomer/i);
  });

  test('should navigate to New Account page', async ({ authenticatedPage }) => {
    const dashboard = new DashboardPage(authenticatedPage);
    await dashboard.goToNewAccount();
    await expect(authenticatedPage).toHaveURL(/newaccount/i);
  });

  test('should navigate to Deposit page', async ({ authenticatedPage }) => {
    const dashboard = new DashboardPage(authenticatedPage);
    await dashboard.goToDeposit();
    await expect(authenticatedPage).toHaveURL(/DepositAmount/i);
  });

  test('should show all navigation menu items', async ({ authenticatedPage }) => {
    const dashboard = new DashboardPage(authenticatedPage);

    await expect(dashboard.newCustomerLink).toBeVisible();
    await expect(dashboard.newAccountLink).toBeVisible();
    await expect(dashboard.depositLink).toBeVisible();
    await expect(dashboard.withdrawalLink).toBeVisible();
    await expect(dashboard.logoutLink).toBeVisible();
  });
});
