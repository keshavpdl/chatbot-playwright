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
            throw new Error(`
Booking confirmation validation failed.

Expected confirmation keywords: ${confirmationKeywords.join(', ')}
Matched keywords: ${matches.join(', ') || 'None'}
Actual response: ${response}
      `);
        }
    }
}
