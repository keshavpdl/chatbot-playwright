Feature: Smoke Tests for Chatbot

@regression @fallback @smoke
Scenario: Chatbot fallback response
  Given user opens chatbot
  When user sends message "asdasd@@@###"
  Then bot should respond with fallback 
    | clientA | I'm sorry, I didn't understand that. Could you please rephrase? |
    | clientB | Apologies, I couldn't comprehend that. Can you try asking differently? |