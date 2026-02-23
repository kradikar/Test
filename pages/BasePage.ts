import { Page, Locator } from '@playwright/test';

/**
 * BasePage — Parent class for all Page Objects.
 *
 * Contains shared utilities so every page class can inherit them.
 * TypeScript gives us:
 *  - Strong typing on the `page` property
 *  - Return types on every method
 *  - IDE autocomplete across the whole project
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Navigate to a URL (relative to baseURL in playwright.config.ts) */
  async navigate(path: string = ''): Promise<void> {
    await this.page.goto(path);
  }

  /** Get the current page <title> */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /** Wait for an element to become visible */
  async waitForElement(selector: string): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'visible' });
  }

  /** Get text content of an element */
  async getText(selector: string): Promise<string | null> {
    return this.page.locator(selector).textContent();
  }

  /** Check whether an element is currently visible */
  async isVisible(selector: string): Promise<boolean> {
    return this.page.locator(selector).isVisible();
  }

  /** Save a screenshot — handy while debugging locally */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }
}
