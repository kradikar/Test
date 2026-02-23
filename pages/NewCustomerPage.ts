import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * TypeScript interface for customer form data.
 * Enforces that callers pass all required fields with correct types.
 * This is one of the biggest wins from TypeScript in test frameworks.
 */
export interface CustomerData {
  name: string;
  gender: 'male' | 'female'; // Union type — only these two values allowed
  dob: string;               // Format: YYYY-MM-DD
  address: string;
  city: string;
  state: string;
  pin: string;               // 6-digit string
  mobile: string;
  email: string;
  password: string;
}

/**
 * NewCustomerPage — Page Object for the New Customer form.
 *
 * Uses the `CustomerData` interface so TypeScript catches missing
 * or mistyped fields at compile time, before tests even run.
 */
export class NewCustomerPage extends BasePage {
  // ─── LOCATORS ─────────────────────────────────────────────────
  readonly customerNameInput: Locator;
  readonly genderMaleRadio: Locator;
  readonly genderFemaleRadio: Locator;
  readonly dobInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly pinInput: Locator;
  readonly mobileInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly resetButton: Locator;
  readonly customerIdCell: Locator;

  constructor(page: Page) {
    super(page);

    this.customerNameInput = page.locator('[name="name"]');
    this.genderMaleRadio   = page.locator('[value="m"]');
    this.genderFemaleRadio = page.locator('[value="f"]');
    this.dobInput          = page.locator('[name="dob"]');
    this.addressInput      = page.locator('[name="addr"]');
    this.cityInput         = page.locator('[name="city"]');
    this.stateInput        = page.locator('[name="state"]');
    this.pinInput          = page.locator('[name="pinno"]');
    this.mobileInput       = page.locator('[name="telephoneno"]');
    this.emailInput        = page.locator('[name="emailid"]');
    this.passwordInput     = page.locator('[name="password"]');
    this.submitButton      = page.locator('[name="sub"]');
    this.resetButton       = page.locator('[name="res"]');
    this.customerIdCell    = page.locator('td[id="Customer ID"]');
  }

  // ─── ACTIONS ──────────────────────────────────────────────────

  /** Fill every field in the new customer form using typed data */
  async fillCustomerForm(data: CustomerData): Promise<void> {
    await this.customerNameInput.fill(data.name);

    // TypeScript union type ensures only 'male' | 'female' is passed
    if (data.gender === 'male') {
      await this.genderMaleRadio.check();
    } else {
      await this.genderFemaleRadio.check();
    }

    await this.dobInput.fill(data.dob);
    await this.addressInput.fill(data.address);
    await this.cityInput.fill(data.city);
    await this.stateInput.fill(data.state);
    await this.pinInput.fill(data.pin);
    await this.mobileInput.fill(data.mobile);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async reset(): Promise<void> {
    await this.resetButton.click();
  }

  /** High-level: fill form and submit in one call */
  async createCustomer(data: CustomerData): Promise<void> {
    await this.fillCustomerForm(data);
    await this.submit();
  }

  // ─── ASSERTIONS / GETTERS ─────────────────────────────────────

  async isCustomerCreated(): Promise<boolean> {
    return this.customerIdCell.isVisible();
  }

  async getCustomerId(): Promise<string | null> {
    return this.customerIdCell.textContent();
  }
}
