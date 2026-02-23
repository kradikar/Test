import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * DashboardPage — Manager home page shown after successful login.
 *
 * Provides typed navigation helpers to every major section.
 */
export class DashboardPage extends BasePage {
  // ─── LOCATORS ─────────────────────────────────────────────────
  readonly welcomeMessage: Locator;
  readonly managerIdText: Locator;

  // Sidebar navigation links
  readonly newCustomerLink: Locator;
  readonly editCustomerLink: Locator;
  readonly newAccountLink: Locator;
  readonly editAccountLink: Locator;
  readonly depositLink: Locator;
  readonly withdrawalLink: Locator;
  readonly fundTransferLink: Locator;
  readonly balanceEnquiryLink: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);

    this.welcomeMessage   = page.locator('.heading3');
    this.managerIdText    = page.locator('table[class="noborder"] tr:nth-child(2) td:nth-child(2)');

    this.newCustomerLink  = page.getByRole('link', { name: 'New Customer' });
    this.editCustomerLink = page.getByRole('link', { name: 'Edit Customer' });
    this.newAccountLink   = page.getByRole('link', { name: 'New Account' });
    this.editAccountLink  = page.getByRole('link', { name: 'Edit Account' });
    this.depositLink      = page.getByRole('link', { name: 'Deposit' });
    this.withdrawalLink   = page.getByRole('link', { name: 'Withdrawal' });
    this.fundTransferLink = page.getByRole('link', { name: 'Fund Transfer' });
    this.balanceEnquiryLink = page.getByRole('link', { name: 'Balance Enquiry' });
    this.logoutLink       = page.getByRole('link', { name: 'Log out' });
  }

  // ─── ACTIONS ──────────────────────────────────────────────────

  async goToNewCustomer(): Promise<void>     { await this.newCustomerLink.click(); }
  async goToNewAccount(): Promise<void>      { await this.newAccountLink.click(); }
  async goToDeposit(): Promise<void>         { await this.depositLink.click(); }
  async goToWithdrawal(): Promise<void>      { await this.withdrawalLink.click(); }
  async goToFundTransfer(): Promise<void>    { await this.fundTransferLink.click(); }
  async goToBalanceEnquiry(): Promise<void>  { await this.balanceEnquiryLink.click(); }

  async logout(): Promise<void> {
    this.page.on('dialog', dialog => dialog.accept());
    await this.logoutLink.click();
  }

  // ─── ASSERTIONS / GETTERS ─────────────────────────────────────

  async isLoaded(): Promise<boolean> {
    return this.welcomeMessage.isVisible();
  }

  async getWelcomeMessage(): Promise<string | null> {
    return this.welcomeMessage.textContent();
  }

  async getManagerId(): Promise<string | null> {
    return this.managerIdText.textContent();
  }
}
