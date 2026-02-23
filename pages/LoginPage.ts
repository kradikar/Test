import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage — Page Object for the Login screen.
 *
 * TypeScript POM pattern:
 *  - Locators typed as `Locator` (Playwright's type)
 *  - All public methods return `Promise<void>` or typed values
 *  - No raw selectors leak into test files
 */
export class LoginPage extends BasePage {
  // ─── LOCATORS ─────────────────────────────────────────────────
  readonly userIdInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);

    this.userIdInput   = page.locator('[name="uid"]');
    this.passwordInput = page.locator('[name="password"]');
    this.loginButton   = page.locator('[name="btnLogin"]');
  }

  // ─── ACTIONS ──────────────────────────────────────────────────

  /** Navigate to the login page */
  async goto(): Promise<void> {
    await this.page.goto('https://demo.guru99.com/V4/index.php');
  }

  async enterUserId(userId: string): Promise<void> {
    await this.userIdInput.fill(userId);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * High-level action: fills both fields and submits.
   * Tests call this instead of chaining the three steps above.
   */
  async login(userId: string, password: string): Promise<void> {
    await this.enterUserId(userId);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  // ─── ASSERTIONS / GETTERS ─────────────────────────────────────

  /** True when the User ID input is visible on the page */
  async isOnLoginPage(): Promise<boolean> {
    return this.userIdInput.isVisible();
  }

  /** Wait until the browser navigates to the manager home page */
  async waitForLoginSuccess(): Promise<void> {
    await this.page.waitForURL('**/Managerhomepage.php');
  }
}
