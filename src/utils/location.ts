import type { LocationDto } from "../services/coworkingEndpoints";

export function locationLine(location: LocationDto | null): string {
  if (!location) return "";
  return [location.neighborhood, location.city].filter(Boolean).join(" · ");
}
