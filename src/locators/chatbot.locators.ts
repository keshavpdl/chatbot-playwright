import { LocatorDefinition } from '../types/locator.types';

export type LocatorMap = Record<string, LocatorDefinition>;

export const chatbotLocators = {

  /* Chatbo Entry Icon */
  chatbotIcon: {
    strategy: 'css',
    value: '#iframe-button',
  },

  chatbotIframe: {
    strategy: 'css',
    value: 'iframe[title="Agent Test Iframe"]',
  },

  /* Message Module */
  messageModule: {
    strategy: 'css',
    value: '#message-module',
  },

  messageList: {
    strategy: 'css',
    value: '#message-module .message-section',
  },

  /* Messages */
  allMessages: {
    strategy: 'css',
    value: '#message-module li.sent, #message-module li.replies',
  },

  botMessages: {
    strategy: 'css',
    value: '#message-module li.sent',
  },

  userMessages: {
    strategy: 'css',
    value: '#message-module li.replies',
  },

  latestBotMessage: {
    strategy: 'css',
    value: '#message-module li.sent:last-of-type',
  },

  latestUserMessage: {
    strategy: 'css',
    value: '#message-module li.replies:last-of-type',
  },

  botMessageText: {
    strategy: 'css',
    value: '#message-module li.sent:last-of-type #utterPara',
  },

  userMessageText: {
    strategy: 'css',
    value: '#message-module li.replies:last-of-type #repliesPara',
  },

  /* Message Input */
  messageInputField: {
    strategy: 'css',
    value: 'textarea#search1',
  },

  sendButton: {
    strategy: 'css',
    value: 'button.submit',
  },

  /* Autosuggest */
  autoSuggestList: {
    strategy: 'css',
    value: '#autosuggest',
  },

  autoSuggestOptions: {
    strategy: 'css',
    value: '#autosuggest .list-group-item',
  },

} as const satisfies LocatorMap;
