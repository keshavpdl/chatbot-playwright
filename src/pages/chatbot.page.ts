import { Page, Locator, expect, FrameLocator } from '@playwright/test';
import { BasePage } from './base.page';
import { chatbotLocators } from '../locators/chatbot.locators';
import { resolveLocator } from '../commons/locator.resolver';

export class ChatbotPage extends BasePage {
    private readonly frame: FrameLocator;

    private readonly messageInput: Locator;
    private readonly sendButton: Locator;
    private readonly latestBotMessage: Locator;
    private readonly botMessages: Locator;

    constructor(page: Page) {
        super(page);

        // Scope everything to iframe
        this.frame = this.page.frameLocator(chatbotLocators.chatbotIframe.value);

        // Resolve locators INSIDE iframe
        this.messageInput = resolveLocator(this.frame, chatbotLocators.messageInputField);
        this.sendButton = resolveLocator(this.frame, chatbotLocators.sendButton);
        this.latestBotMessage = resolveLocator(this.frame, chatbotLocators.botMessageText);
        this.botMessages = resolveLocator(this.frame, chatbotLocators.botMessages);
    }

    async openChatbot(): Promise<void> {
        const icon = resolveLocator(this.page, chatbotLocators.chatbotIcon);
        await icon.waitFor({ state: 'visible' });
        await icon.click();
    }

    async validateGreetingContains(expectedText: string, timeout = 10000): Promise<void> {
        await expect(this.latestBotMessage).toBeVisible({ timeout });
        await expect(this.latestBotMessage).toContainText(expectedText, { timeout });
    }

    async sendMessage(message: string): Promise<void> {
        await this.messageInput.waitFor({ state: 'visible' });
        await this.messageInput.pressSequentially(message);
        await this.sendButton.click();
    }


    async getLatestResponse(timeout = 10000): Promise<string> {
        // Selector to find li.sent that comes after the last li.replies
        const responseLocator = this.frame.locator(`${chatbotLocators.botMessages.value}`).last();

        await expect(responseLocator).toBeVisible({ timeout });
        await expect(responseLocator).not.toHaveText('', { timeout });

        return (await responseLocator.innerText()).trim();
    }


    async getAllResponses(): Promise<string[]> {
        const count = await this.botMessages.count();
        const responses: string[] = [];

        for (let i = 0; i < count; i++) {
            responses.push(
                (await this.botMessages.nth(i).innerText()).trim()
            );
        }

        return responses;
    }
}
