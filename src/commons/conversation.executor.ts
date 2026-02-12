import { ChatbotPage } from '../pages/chatbot.page';
import { IntentValidator } from '../commons/chatbot/intent.validator'
import { BookingValidator } from '../commons/chatbot/booking.validator';
import { FallbackValidator } from '../commons/chatbot/fallback.validator';

export async function executeConversationFlow(
    chatbot: ChatbotPage,
    fixture: any
): Promise<void> {

    // Validate greeting first
    if (fixture.greeting) {
        await chatbot.validateGreetingContains(fixture.greeting.expectedKeywords[0]);
    }

    for (const step of fixture.conversation.flow) {

        await chatbot.sendMessage(step.message);

        const response = await chatbot.getLatestResponse();

        // Validate expected keywords for this step
        IntentValidator.validateByExpectedKeywords(
            response,
            step.expectedKeywords
        );

        // Ensure fallback not triggered unexpectedly
        if (fixture.fallback?.enabled) {
            FallbackValidator.ensureNoFallback(
                response,
                fixture.fallback.messages
            );
        }
    }
}

export async function validateBooking(
    chatbot: ChatbotPage,
    fixture: any
): Promise<void> {

    const response = await chatbot.getLatestResponse();

    BookingValidator.validateConfirmation(
        response,
        fixture.booking.confirmationKeywords
    );
}
