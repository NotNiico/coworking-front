import type { CoworkingSpaceDto, LocationDto } from "../services/coworkingEndpoints";

export function locationLine(location: LocationDto | null): string {
  if (!location) return "";
  return [location.neighborhood, location.city].filter(Boolean).join(" · ");
}

export function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

export function matchesQuery(space: CoworkingSpaceDto, query: string): boolean {
  const needle = normalize(query);
  if (!needle) return true;
  const { location } = space;
  return [space.name, space.organizationName, location?.address, location?.neighborhood, location?.city]
    .some((field) => field && normalize(field).includes(needle));
}
