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

export function fullAddress(location: LocationDto | null): string {
  if (!location) return "";
  return [location.address, location.neighborhood, location.city].filter(Boolean).join(", ");
}

export function coordinatesOf(location: LocationDto | null): [number, number] | null {
  if (location?.latitude == null || location.longitude == null) return null;
  return [location.latitude, location.longitude];
}

export function directionsUrl([latitude, longitude]: [number, number]): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
}

export interface OrganizationPin {
  organizationId: number;
  organizationName: string;
  coordinates: [number, number];
  spaceCount: number;
  minHourlyPrice: number;
}

export function groupByOrganization(spaces: CoworkingSpaceDto[]): OrganizationPin[] {
  const pins = new Map<number, OrganizationPin>();
  for (const space of spaces) {
    const coordinates = coordinatesOf(space.location);
    if (!coordinates) continue;
    const pin = pins.get(space.organizationId);
    if (pin) {
      pin.spaceCount += 1;
      pin.minHourlyPrice = Math.min(pin.minHourlyPrice, space.hourlyPrice);
    } else {
      pins.set(space.organizationId, {
        organizationId: space.organizationId,
        organizationName: space.organizationName,
        coordinates,
        spaceCount: 1,
        minHourlyPrice: space.hourlyPrice,
      });
    }
  }
  return [...pins.values()];
}
