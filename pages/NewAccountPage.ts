import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/** Allowed account types — union type prevents typos at compile time */
export type AccountType = 'Savings' | 'Current';

/**
 * NewAccountPage — Page Object for creating a new bank account.
 *
 * Demonstrates typed dropdown handling with a union type for AccountType.
 */
export class NewAccountPage extends BasePage {
  // ─── LOCATORS ─────────────────────────────────────────────────
  readonly customerIdInput: Locator;
  readonly accountTypeSelect: Locator;
  readonly initialDepositInput: Locator;
  readonly submitButton: Locator;
  readonly resetButton: Locator;
  readonly accountIdCell: Locator;
  readonly currentAmountCell: Locator;

  constructor(page: Page) {
    super(page);

    this.customerIdInput     = page.locator('[name="cusid"]');
    this.accountTypeSelect   = page.locator('[name="selaccount"]');
    this.initialDepositInput = page.locator('[name="inideposit"]');
    this.submitButton        = page.locator('[name="button2"]');
    this.resetButton         = page.locator('[name="reset"]');
    this.accountIdCell       = page.locator('td[id="Account ID"]');
    this.currentAmountCell   = page.locator('td[id="Current Amount"]');
  }

  // ─── ACTIONS ──────────────────────────────────────────────────

  async enterCustomerId(customerId: string): Promise<void> {
    await this.customerIdInput.fill(customerId);
  }

  /**
   * Select account type from the dropdown.
   * The `AccountType` union ensures only 'Savings' | 'Current' compiles.
   */
  async selectAccountType(accountType: AccountType): Promise<void> {
    await this.accountTypeSelect.selectOption({ label: accountType });
  }

  async enterInitialDeposit(amount: string): Promise<void> {
    await this.initialDepositInput.fill(amount);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  /** High-level: full account creation in one call */
  async createAccount(
    customerId: string,
    accountType: AccountType,
    initialDeposit: string
  ): Promise<void> {
    await this.enterCustomerId(customerId);
    await this.selectAccountType(accountType);
    await this.enterInitialDeposit(initialDeposit);
    await this.submit();
  }

  // ─── ASSERTIONS / GETTERS ─────────────────────────────────────

  async isAccountCreated(): Promise<boolean> {
    return this.accountIdCell.isVisible();
  }

  async getAccountId(): Promise<string | null> {
    await this.accountIdCell.waitFor({ state: 'visible' });
    return this.accountIdCell.textContent();
  }

  async getCurrentAmount(): Promise<string | null> {
    return this.currentAmountCell.textContent();
  }
}
