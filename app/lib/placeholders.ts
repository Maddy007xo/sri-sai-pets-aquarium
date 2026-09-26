/** A value like "[PHONE]" or "[XX]" is an unfilled placeholder. */
const PLACEHOLDER = /^\[[A-Z0-9 &_./-]+\]$/;

export function isPlaceholder(value: string | null | undefined): boolean {
  return value == null || PLACEHOLDER.test(value.trim());
}

/** Returns the value only when it is real business data. */
export function realValue(value: string | null | undefined): string | undefined {
  return isPlaceholder(value) ? undefined : (value as string);
}
