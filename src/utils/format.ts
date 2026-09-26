import type { CoworkingSpaceDto, SpaceType } from "../services/coworkingEndpoints";

export function formatPesos(amount: number): string {
  return `$${amount.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`;
}

export function hourlyLabel(space: Pick<CoworkingSpaceDto, "hourlyPrice">): string {
  return `desde ${formatPesos(space.hourlyPrice)} la hora`;
}

export function dailyLabel(space: Pick<CoworkingSpaceDto, "dailyPrice">): string | null {
  return space.dailyPrice === null ? null : `${formatPesos(space.dailyPrice)} el día`;
}

export function capacityLabel(type: SpaceType, capacity: number): string {
  if (type === "Escritorio") {
    return capacity <= 1 ? "Escritorio individual" : `Escritorio para ${capacity}`;
  }
  return `${type} para ${capacity} ${capacity === 1 ? "persona" : "personas"}`;
}

export function approvalLabel(requiresApproval: boolean): string {
  return requiresApproval ? "Con aprobación de la empresa" : "Reserva instantánea";
}
