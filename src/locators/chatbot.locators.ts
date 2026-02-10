import { LocatorDefinition } from '../types/locator.types';

export type LocatorMap = Record<string, LocatorDefinition>;

export const chatbotLocators = {
  chatbotIcon: {
    strategy: 'role',
    value: 'image',
    options: { index: 0 },
  },

  messageInput: {
    strategy: 'testId',
    value: 'chat-input',
  },

  sendButton: {
    strategy: 'testId',
    value: 'send-btn',
  },

  botResponse: {
    strategy: 'testId',
    value: 'bot-response',
  },
} as const satisfies LocatorMap;
