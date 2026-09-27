import type { CoworkingSpaceDto, SpaceType } from "../services/coworkingEndpoints";

export function formatPesos(amount: number): string {
  return `$${amount.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`;
}

export function priceLines(space: Pick<CoworkingSpaceDto, "hourlyPrice" | "dailyPrice">): {
  main: string;
  secondary: string | null;
} {
  const hourly = `${formatPesos(space.hourlyPrice)} / hora`;
  if (space.dailyPrice === null) return { main: hourly, secondary: null };
  return { main: `Desde ${hourly}`, secondary: `${formatPesos(space.dailyPrice)} / día` };
}

export function capacityText(type: SpaceType, capacity: number): string {
  if (type === "Escritorio") return capacity <= 1 ? "1 persona" : `${capacity} personas`;
  return capacity <= 1 ? "1 persona" : `Hasta ${capacity} personas`;
}

export function isSinglePerson(type: SpaceType, capacity: number): boolean {
  return type === "Escritorio" || capacity <= 1;
}

export function amenityLabels(space: Pick<CoworkingSpaceDto, "hasProjector" | "hasSound">): string[] {
  const out: string[] = [];
  if (space.hasProjector) out.push("Proyector");
  if (space.hasSound) out.push("Sonido");
  return out;
}

export const TYPE_PLURAL: Record<SpaceType, string> = {
  Sala: "salas",
  Escritorio: "escritorios",
  Auditorio: "auditorios",
};

export const BOOKING_MODE = {
  instant: {
    label: "Reserva instantánea",
    help: "Tu reserva queda confirmada al pagar.",
  },
  approval: {
    label: "Requiere aprobación",
    help: "Pagás ahora y la empresa aprueba tu solicitud. Si no la aprueba, te devolvemos el total.",
  },
} as const;
