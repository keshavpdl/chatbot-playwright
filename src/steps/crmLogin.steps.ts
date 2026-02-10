// chatbot.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../hooks/hooks';
import { logger } from '../commons/logger';
import { ENV } from '../../configs/env/env.helper';
import { CrmLoginPage } from '../pages/crmLogin.page';

let crmLoginPage: CrmLoginPage;

Given(`user navigates to the CRM application`, async () => {
    // Instantiate after page is ready

    crmLoginPage = new CrmLoginPage(page);

    logger.info(`Navigating to ${ENV.crm} CRM application`);
    await crmLoginPage.navigateToCrm();
});

When('user logs in to CRM with valid credentials', async () => {
    logger.info('Logging in with valid credentials');
    await crmLoginPage.login();
});
