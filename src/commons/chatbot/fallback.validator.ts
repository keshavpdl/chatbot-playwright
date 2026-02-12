export class FallbackValidator {
    static validateFallback(
        response: string,
        fallbackMessages: string[]
    ): void {
        const normalized = response.toLowerCase();

        const matched = fallbackMessages.find(message =>
            normalized.includes(message.toLowerCase())
        );

        if (!matched) {
            throw new Error(`
Fallback validation failed.

Expected one of:
${fallbackMessages.join('\n')}

Actual response:
${response}
      `);
        }
    }

    static ensureNoFallback(
        response: string,
        fallbackMessages: string[]
    ): void {
        const normalized = response.toLowerCase();

        const matched = fallbackMessages.find(message =>
            normalized.includes(message.toLowerCase())
        );

        if (matched) {
            throw new Error(`
Unexpected fallback detected.

Matched fallback: "${matched}"
Actual response:
${response}
      `);
        }
    }
}
