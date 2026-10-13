import type { CoworkingSpaceDto, LocationDto, SpaceType } from "../services/coworkingEndpoints";
import { formatPesos } from "./format";

const PIN_THUMBNAILS = 3;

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
  location: LocationDto;
  spaceCount: number;
  minHourlyPrice: number;
  types: SpaceType[];
  thumbnails: string[];
}

export function groupByOrganization(spaces: CoworkingSpaceDto[]): OrganizationPin[] {
  const pins = new Map<number, OrganizationPin>();
  for (const space of spaces) {
    const coordinates = coordinatesOf(space.location);
    if (!coordinates) continue;
    const thumbnail = space.images[0]?.thumbnailUrl;
    const pin = pins.get(space.organizationId);
    if (pin) {
      pin.spaceCount += 1;
      pin.minHourlyPrice = Math.min(pin.minHourlyPrice, space.hourlyPrice);
      if (!pin.types.includes(space.type)) pin.types.push(space.type);
      if (thumbnail && pin.thumbnails.length < PIN_THUMBNAILS) pin.thumbnails.push(thumbnail);
    } else {
      pins.set(space.organizationId, {
        organizationId: space.organizationId,
        organizationName: space.organizationName,
        coordinates,
        location: space.location!,
        spaceCount: 1,
        minHourlyPrice: space.hourlyPrice,
        types: [space.type],
        thumbnails: thumbnail ? [thumbnail] : [],
      });
    }
  }
  return [...pins.values()];
}

export function pinSummary(pin: OrganizationPin): string {
  const price = formatPesos(pin.minHourlyPrice);
  return pin.spaceCount === 1 ? `1 espacio · ${price} la hora` : `${pin.spaceCount} espacios · desde ${price} la hora`;
}
