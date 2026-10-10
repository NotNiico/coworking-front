import type { CoworkingSpaceDto, SpaceType } from "../services/coworkingEndpoints";

export interface PricingExample {
  space: CoworkingSpaceDto;
  hourlyPrice: number;
  dailyPrice: number;
  dayHours: number;
  capHours: number;
}

function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function dayHours(space: CoworkingSpaceDto): number {
  const open = space.businessHours.find((d) => d.isOpen);
  if (!open) return 0;
  return Math.floor((toMinutes(open.closeTime) - toMinutes(open.openTime)) / 60);
}

export function pickPricingExample(spaces: CoworkingSpaceDto[]): PricingExample | null {
  let best: PricingExample | null = null;
  for (const space of spaces) {
    if (space.dailyPrice === null) continue;
    const hours = dayHours(space);
    const capHours = Math.ceil(space.dailyPrice / space.hourlyPrice);
    if (capHours >= hours) continue;
    const example = { space, hourlyPrice: space.hourlyPrice, dailyPrice: space.dailyPrice, dayHours: hours, capHours };
    if (!best || capHours / hours < best.capHours / best.dayHours) best = example;
  }
  return best;
}

export interface TypeSummary {
  type: SpaceType;
  count: number;
  maxCapacity: number;
  minHourlyPrice: number;
}

const TYPE_ORDER: SpaceType[] = ["Escritorio", "Sala", "Auditorio"];

export function summarizeTypes(spaces: CoworkingSpaceDto[]): TypeSummary[] {
  return TYPE_ORDER.flatMap((type) => {
    const ofType = spaces.filter((s) => s.type === type);
    if (ofType.length === 0) return [];
    return [{
      type,
      count: ofType.length,
      maxCapacity: Math.max(...ofType.map((s) => s.capacity)),
      minHourlyPrice: Math.min(...ofType.map((s) => s.hourlyPrice)),
    }];
  });
}
