import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { perfectgymLocators } from '../locators/perfectgym.locator';
import { resolveLocator } from '../commons/locator.resolver';
import { ENV } from '../../configs/env/env.helper';
import { fixture } from '../commons/fixture.helper';

export class perfectgym extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async login(): Promise<void> {
        if (typeof ENV.crmConfig.username !== 'string') {
            throw new Error('Username is not a string');
        }
        await resolveLocator(this.page, perfectgymLocators.emailInput).fill(ENV.crmConfig.username);
        if (typeof ENV.crmConfig.password !== 'string') {
            throw new Error('Password is not a string');
        }
        await resolveLocator(this.page, perfectgymLocators.passwordInput).fill(ENV.crmConfig.password);
        await resolveLocator(this.page, perfectgymLocators.loginButton).click();
    }

    async waitFor(seconds: number): Promise<void> {
        await this.page.waitForTimeout(seconds * 1000);
    }

    async switchtoCRM(): Promise<void> {        
        await resolveLocator(this.page, perfectgymLocators.switchtoCRM).click();        
        console.log("click switch to CRM!!");
    }

    async leadsTab(): Promise<void> {
        await resolveLocator(this.page, perfectgymLocators.leadHeading).click();        
        await resolveLocator(this.page, perfectgymLocators.leadsTab).click();        
        console.log("click leads tab!!");
    }

    async activeLeadsTab(): Promise<void> {        
        await resolveLocator(this.page, perfectgymLocators.activeLeads).click();        
        console.log("click active leads tab!!");
    }

    async searchForLead(): Promise<void> {        
        await resolveLocator(this.page, perfectgymLocators.search).nth(3).fill(fixture.booking?.email);        
        console.log("Search for LeadName!!");
    }

    async selectLead(): Promise<void> {
        const leadxpath = resolveLocator(this.page, perfectgymLocators.Lead);
        console.log("lead xpath:", leadxpath);        
        await resolveLocator(this.page, perfectgymLocators.Lead).click();        
        console.log("click on Lead!!");
    }

    async getStatus(): Promise<string> {
        const statustxt = (await resolveLocator(this.page, perfectgymLocators.leadstatus).nth(0).innerText()).trim();        
        console.log("Lead status text:", statustxt);        
        return statustxt;
    }

    async outcomeStatus(): Promise<string> {
        const outcomestatustxt = (await resolveLocator(this.page, perfectgymLocators.outcomeStatus).innerText()).trim();        
        console.log("Outcome status text:", outcomestatustxt);        
        return outcomestatustxt;
    }

}