import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * DepositPage — Page Object for the Deposit screen.
 */
export class DepositPage extends BasePage {
  // ─── LOCATORS ─────────────────────────────────────────────────
  readonly accountNumberInput: Locator;
  readonly amountInput: Locator;        // Note: typo "ammount" in the real app
  readonly descriptionInput: Locator;
  readonly submitButton: Locator;
  readonly resetButton: Locator;
  readonly transactionIdCell: Locator;
  readonly currentBalanceCell: Locator;

  constructor(page: Page) {
    super(page);

    this.accountNumberInput  = page.locator('[name="accountno"]');
    this.amountInput         = page.locator('[name="ammount"]'); // app typo
    this.descriptionInput    = page.locator('[name="desc"]');
    this.submitButton        = page.locator('[name="AccSubmit"]');
    this.resetButton         = page.locator('[name="res"]');
    this.transactionIdCell   = page.locator('td[id="Transaction ID"]');
    this.currentBalanceCell  = page.locator('td[id="Current Balance"]');
  }

  // ─── ACTIONS ──────────────────────────────────────────────────

  /**
   * Make a deposit.
   * @param accountNumber - Target account number
   * @param amount        - Deposit amount as a string (e.g. '1000')
   * @param description   - Transaction description (defaults to 'Test Deposit')
   */
  async makeDeposit(
    accountNumber: string,
    amount: string,
    description: string = 'Test Deposit'
  ): Promise<void> {
    await this.accountNumberInput.fill(accountNumber);
    await this.amountInput.fill(amount);
    await this.descriptionInput.fill(description);
    await this.submitButton.click();
  }

  // ─── ASSERTIONS / GETTERS ─────────────────────────────────────

  async isDepositSuccessful(): Promise<boolean> {
    return this.transactionIdCell.isVisible();
  }

  async getTransactionId(): Promise<string | null> {
    await this.transactionIdCell.waitFor({ state: 'visible' });
    return this.transactionIdCell.textContent();
  }

  async getCurrentBalance(): Promise<string | null> {
    return this.currentBalanceCell.textContent();
  }
}
