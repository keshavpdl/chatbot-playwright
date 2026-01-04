import { LocatorMap } from './locator.interface';

export const chatbotLocators: LocatorMap = {
  chatbotIcon: {
    strategy: 'role',
    value: 'img',
    options: { name: 'Palmbot' }
  },

  messageInput: {
    strategy: 'testId',
    value: 'chat-input'
  },

  sendButton: {
    strategy: 'testId',
    value: 'send-btn'
  },

  botResponse: {
    strategy: 'testId',
    value: 'bot-response'
  }
};
