export const MIN_PASSWORD = 8;
export const MAX_PASSWORD = 64;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function passwordLengthError(value: string): string | null {
  if (value.length < MIN_PASSWORD) return `Debe tener al menos ${MIN_PASSWORD} caracteres.`;
  if (value.length > MAX_PASSWORD) return `Puede tener hasta ${MAX_PASSWORD} caracteres.`;
  return null;
}
