import { logger } from '../../utils/logger';

export class IntentValidator {
    static validateByExpectedKeywords(
        response: string,
        expectedKeywords: string[],
        minimumMatch = 1
    ): void {

        const normalized = response.toLowerCase();

        const matches = expectedKeywords.filter(keyword =>
            normalized.includes(keyword.toLowerCase())
        );

        if (matches.length < minimumMatch) {
            logger.error(`Intent validation failed.
Expected: ${expectedKeywords.join(', ')}
Matched: ${matches.join(', ') || 'None'}
Actual: ${response}`);

            throw new Error('Intent keyword validation failed.');
        }

        logger.info(`Intent validation passed. Matched: ${matches.join(', ')}`);
    }
}
