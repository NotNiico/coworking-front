export function safeReturnTo(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

export function withReturnTo(path: string, returnTo: string, extra: Record<string, string> = {}): string {
  const params = new URLSearchParams(extra);
  if (returnTo !== "/") params.set("volver", returnTo);
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}
