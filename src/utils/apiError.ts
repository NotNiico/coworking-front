import { isAxiosError } from "axios";

export function apiErrorMessage(err: unknown, fallback: string): string {
  if (!isAxiosError(err)) return fallback;
  const message = (err.response?.data as { message?: string } | undefined)?.message;
  return message ?? fallback;
}

export function apiErrorStatus(err: unknown): number | null {
  return isAxiosError(err) ? (err.response?.status ?? null) : null;
}
