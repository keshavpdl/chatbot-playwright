import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { chatbotLocators } from '../locators/chatbot.locators';
import { resolveLocator } from '../commons/locator.resolver';

export class ChatbotPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  async openChatbot(): Promise<void> {
    await resolveLocator(this.page, chatbotLocators.chatbotIcon).click();
  }

  async allowLocationAccess(): Promise<void> {
    await resolveLocator(this.page, chatbotLocators.locationAccess).click();
  }

  async denyLocationAccess(): Promise<void> {
    await resolveLocator(this.page, chatbotLocators.neverAllow).click();
  }

  async blockLocationAccess(): Promise<void> {
    await resolveLocator(this.page, chatbotLocators.blockLocationAccess).click();
  }

  async sendMessage(msg: string): Promise<void> {
    const input = resolveLocator(this.page, chatbotLocators.messageInput);
    await input.fill(msg);
    await resolveLocator(this.page, chatbotLocators.sendButton).click();
  }

  async getResponse(): Promise<string> {
    const response = resolveLocator(this.page, chatbotLocators.botResponse);
    await response.waitFor({ state: 'visible' });
    return response.innerText();
  }
}