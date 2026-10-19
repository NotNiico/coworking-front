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

export function formatDuration(minutes: number): string {
  if (minutes % 60 === 0) return minutes === 60 ? "1 hora" : `${minutes / 60} horas`;
  if (minutes > 60) return `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
  return `${minutes} minutos`;
}

export function formatLongDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
}

export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" });
}

export function formatClock(iso: string): string {
  return new Date(iso).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
}

export function formatCountdown(ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export const DAY_NAMES =["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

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
    help: "El pago se realiza al reservar y la empresa debe aprobar la solicitud. Si la rechaza, te devolvemos el importe total.",
  },
} as const;
