// chatbot.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../hooks/hooks';
import { ChatbotPage } from '../pages/chatbot.page';
import { expectNonEmptyResponse } from '../commons/assertions';
import { logger } from '../commons/logger';
import { fixture } from '../commons/fixture.helper';
import { validateFallbackResponse } from '../commons/fallback.assertion';

let chatbot: ChatbotPage;

Given('user opens chatbot', async () => {
  // Instantiate after page is ready
  chatbot = new ChatbotPage(page);

  logger.info('Opening chatbot');
  await chatbot.navigate();
  await chatbot.openChatbot();
});

When('user sends message {string}', async (msg: string) => {
  if (!chatbot) throw new Error('ChatbotPage not initialized');
  logger.info(`Sending message: ${msg}`);
  await chatbot.sendMessage(msg);
});

Then('bot should respond', async () => {
  if (!chatbot) throw new Error('ChatbotPage not initialized');
  const response = await chatbot.getResponse();
  logger.info(`Bot response: ${response}`);
  expectNonEmptyResponse(response);
});

Then('bot should respond with fallback', async () => {
  if (!chatbot) throw new Error('ChatbotPage not initialized');
  const response = await chatbot.getResponse();

  if (!fixture.fallback?.enabled) {
    throw new Error('Fallback validation is disabled for this client');
  }

  validateFallbackResponse(response, fixture.fallback.messages);
});
