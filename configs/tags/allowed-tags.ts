export const ALLOWED_TAGS = [
  '@smoke',
  '@regression',
  '@fallback',
  '@critical',
  '@sanity'
] as const;

export type AllowedTag = typeof ALLOWED_TAGS[number];
