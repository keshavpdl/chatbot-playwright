import { Page } from '@playwright/test';
import { ENV } from '../../configs/env/env.helper';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    if (!page) {
      throw new Error('Playwright page was not initialized');
    }
    this.page = page;
  }

  async navigate() {
    await this.page.goto(ENV.baseUrl);
  }
}
