import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { chatbotLocators } from '../locators/chatbot.locators';
import { resolveLocator } from '../commons/locator.resolver';

export class ChatbotPage extends BasePage {

  async openChatbot() {
    await resolveLocator(this.page, chatbotLocators.chatbotIcon).click();
  }

  async sendMessage(msg: string) {
    await resolveLocator(this.page, chatbotLocators.messageInput).fill(msg);
    await resolveLocator(this.page, chatbotLocators.sendButton).click();
  }

  async getResponse(): Promise<string> {
    return resolveLocator(this.page, chatbotLocators.botResponse).innerText();
  }
}
