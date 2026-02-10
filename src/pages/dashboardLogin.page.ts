import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { loginLocators } from '../locators/dashboardLogin.locator';
import { resolveLocator } from '../commons/locator.resolver';
import { ENV } from '../../configs/env/env.helper';


export class DashboardLoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async login(): Promise<void> {
        await resolveLocator(this.page, loginLocators.emailInput).fill(ENV.email);
        await resolveLocator(this.page, loginLocators.passwordInput).fill(ENV.password);
        await resolveLocator(this.page, loginLocators.loginButton).click();
    }

    async waitFor(seconds: number): Promise<void> {
        await this.page.waitForTimeout(seconds * 1000);
    }

    async searchClient(): Promise<void> {
        await resolveLocator(this.page, loginLocators.searchClientInput).fill(ENV.client);
    }

    async selectClientFromTable(): Promise<void> {
        await resolveLocator(this.page, loginLocators.selectClientFromTable).click();
    }
}