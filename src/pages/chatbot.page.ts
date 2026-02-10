// import { Page } from '@playwright/test';
// import { BasePage } from './base.page';
// import { chatbotLocators } from '../locators/chatbot.locators';
// import { resolveLocator } from '../commons/locator.resolver';

// export class ChatbotPage extends BasePage {

//   constructor(page: Page) {
//     super(page);
//   }

//   async openChatbot(): Promise<void> {
//     await resolveLocator(this.page, chatbotLocators.chatbotIcon).click();
//   }

//   async allowLocationAccess(): Promise<void> {
//     await this.page.evaluate(() => {
//       navigator.permissions.query({ name: 'geolocation' }).then(result => {
//         if (result.state === 'granted' || result.state === 'prompt') {
//           // User will see the browser prompt
//         }
//       });
//     });
//   }

//   async denyLocationAccess(): Promise<void> {
//     await this.page.evaluate(() => {
//       navigator.permissions.query({ name: 'geolocation' }).then(result => {
//         if (result.state === 'denied') {
//           // Already denied
//         }
//       });
//     });
//   }

//   async blockLocationAccess(): Promise<void> {
//     await this.page.route('**/*', route => {
//       route.request().resourceType() === 'geolocation' ?
//         route.abort() : route.continue();
//     });
//   }

//   async sendMessage(msg: string): Promise<void> {
//     const input = resolveLocator(this.page, chatbotLocators.messageInput);
//     await input.fill(msg);
//     await resolveLocator(this.page, chatbotLocators.sendButton).click();
//   }

//   async getResponse(): Promise<string> {
//     const response = resolveLocator(this.page, chatbotLocators.botResponse);
//     await response.waitFor({ state: 'visible' });
//     return response.innerText();
//   }
// }