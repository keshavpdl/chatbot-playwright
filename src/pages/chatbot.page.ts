import { Page, Locator, FrameLocator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { chatbotLocators } from '../locators/chatbot.locators';
import { resolveLocator } from '../utils/locator.resolver';
import { logger } from '../utils/logger';

export class ChatbotPage extends BasePage {
    private readonly frame: FrameLocator;
    private readonly messageInput: Locator;
    private readonly sendButton: Locator;
    private readonly botMessages: Locator;

    constructor(page: Page) {
        super(page);

        this.frame = this.page.frameLocator(chatbotLocators.chatbotIframe.value);

        this.messageInput = resolveLocator(this.frame, chatbotLocators.messageInputField);
        this.sendButton = resolveLocator(this.frame, chatbotLocators.sendButton);
        this.botMessages = resolveLocator(this.frame, chatbotLocators.botMessages);
    }

    async openChatbot(): Promise<void> {
        const icon = resolveLocator(this.page, chatbotLocators.chatbotIcon);
        await icon.waitFor({ state: 'visible' });
        await icon.click();

        logger.info('Chatbot opened successfully');
    }

    async getGreeting(timeout = 10000): Promise<string> {
        const firstMessage = this.botMessages.first();
        await expect(firstMessage).toBeVisible({ timeout });

        const greeting = (await firstMessage.innerText()).trim();

        logger.info(`Greeting message found: ${greeting}`);
        return greeting;
    }

    async sendMessageAndWaitForResponse(
        message: string,
        timeout = 15000
    ): Promise<string> {

        await this.messageInput.waitFor({ state: 'visible' });

        const initialCount = await this.botMessages.count();

        logger.info(`Message send: ${message}`);

        await this.messageInput.fill(message);
        await this.sendButton.click();

        await expect(async () => {
            const newCount = await this.botMessages.count();
            expect(newCount).toBeGreaterThan(initialCount);
        }).toPass({ timeout });

        const latest = this.botMessages.last();
        await expect(latest).not.toHaveText('', { timeout });

        // small stabilization wait for streaming bots
        await this.page.waitForTimeout(500);

        const response = (await latest.innerText()).trim();

        logger.info(`Message received: ${response}`);

        return response;
    }

    async getLatestResponse(): Promise<string> {
        const latest = this.botMessages.last();
        await expect(latest).toBeVisible();
        const response = (await latest.innerText()).trim();

        logger.info(`Latest response fetched: ${response}`);

        return response;
    }
}
