import { LocatorMap } from './locator.interface';

export const chatbotLocators: LocatorMap = {
  chatbotIcon: {
    strategy: 'role',
    value: 'image',
    options: { index: 0 }
  },

  locationAccess:{
    strategy: 'text',
    value: 'Allow',
  },

  neverAllow:{
    strategy: 'text',
    value: 'Never Allow',
  },

  blockLocationAccess:{
    strategy: 'text',
    value: 'Block',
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
