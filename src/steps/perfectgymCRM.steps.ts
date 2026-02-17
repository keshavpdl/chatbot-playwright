// chatbot.steps.ts
import { expect } from '@playwright/test';
import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../hooks/hooks';
import { logger } from '../commons/logger';
import { ENV } from '../../configs/env/env.helper';
import { perfectgym } from '../pages/perfectgym.page';
import { fixture } from '../commons/fixture.helper';

let perfectgymPage: perfectgym;

Given(`user navigates to the perfectgym CRM application`, async () => {
    // Instantiate after page is ready

    perfectgymPage = new perfectgym(page);

    logger.info(`Navigating to ${ENV.crm} CRM application`);
    await perfectgymPage.navigateToCrm();
});

When('user logs in to perfectgym CRM with valid credentials', async () => {
    logger.info('Logging in with valid credentials');
    await perfectgymPage.login();
});

Then('user clicks on switchToSales', async () => {
    logger.info('Switched to Sales');
    await perfectgymPage.switchtoSales();
});

Then('user clicks on Leads', async () => {
    logger.info('Click on leads left side bar Item');
    await perfectgymPage.leadsNavItem();
});

Then('user search for lead name', async () => {
    logger.info('Search for lead name');
    await perfectgymPage.searchForLead();
});

Then('user clicks on new created Lead', async () => {
    logger.info('click on new created lead');
    await perfectgymPage.selectLead();
});

Then('verify lead status', async () => {
  const leadstatus = await perfectgymPage.getStatus();
  logger.info(`Lead status text: ${leadstatus}`);
  const leadexpectedResults = fixture.keepme_crm.leadStatus;
  console.log('Expected Tour status', leadexpectedResults);
  expect(leadstatus).toContain(leadexpectedResults);
});

Then('verify outcome status', async () => {
  const outcomestatus = await perfectgymPage.outcomeStatus();
  logger.info(`Lead outcome status text: ${outcomestatus}`);
  const outcomeexpectedResults = fixture.keepme_crm.outcomeStatus;
  console.log('Expected lead outcome status', outcomeexpectedResults);
  expect(outcomestatus).toContain(outcomeexpectedResults);
});