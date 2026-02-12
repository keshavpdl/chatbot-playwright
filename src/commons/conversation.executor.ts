import { ChatbotPage } from '../pages/chatbot.page';
import { ChatbotAssertionEngine } from '../commons/chatbot/assertion.engine';
import { logger } from '../utils/logger';

export async function executeConversationFlow(
    chatbot: ChatbotPage,
    fixture: any
): Promise<void> {

    logger.info('Starting conversation flow');

    if (fixture.greeting) {
        const greeting = await chatbot.getGreeting();

        ChatbotAssertionEngine.validateGreeting(
            greeting,
            fixture.greeting.expectedKeywords
        );
    }

    for (const step of fixture.conversation.flow) {

        const response = await chatbot.sendMessageAndWaitForResponse(step.message);

        ChatbotAssertionEngine.validateConversationStep(
            response,
            step,
            fixture
        );
    }

    logger.info('Conversation flow completed successfully');
}

export async function validateBooking(
    chatbot: ChatbotPage,
    fixture: any
): Promise<void> {

    const response = await chatbot.getLatestResponse();

    ChatbotAssertionEngine.validateBooking(response, fixture);

    logger.info('Booking validation completed successfully');
}
