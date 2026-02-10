import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { crmLoginLocators } from '../locators/crmLogin.locator';
import { resolveLocator } from '../commons/locator.resolver';
import { ENV } from '../../configs/env/env.helper';


export class CrmLoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async login(): Promise<void> {
        if (typeof ENV.crmConfig.username !== 'string') {
            throw new Error('Username is not a string');
        }
        await resolveLocator(this.page, crmLoginLocators.emailInput).fill(ENV.crmConfig.username);
        if (typeof ENV.crmConfig.password !== 'string') {
            throw new Error('Password is not a string');
        }
        await resolveLocator(this.page, crmLoginLocators.passwordInput).fill(ENV.crmConfig.password);
        await resolveLocator(this.page, crmLoginLocators.loginButton).click();
    }

    async waitFor(seconds: number): Promise<void> {
        await this.page.waitForTimeout(seconds * 1000);
    }
}