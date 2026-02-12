import { logger } from '../../utils/logger';

export class BookingValidator {

    static validateConfirmation(
        response: string,
        confirmationKeywords: string[],
        minimumMatch = 1
    ): void {

        const normalized = response.toLowerCase();

        const matches = confirmationKeywords.filter(keyword =>
            normalized.includes(keyword.toLowerCase())
        );

        if (matches.length < minimumMatch) {
            logger.error(`Booking confirmation failed.
Expected: ${confirmationKeywords.join(', ')}
Actual: ${response}`);

            throw new Error('Booking confirmation validation failed.');
        }

        logger.info(`Booking confirmed. Matched: ${matches.join(', ')}`);
    }
}
