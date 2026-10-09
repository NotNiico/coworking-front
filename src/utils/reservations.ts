import type { CoworkingReservationDto } from "../services/coworkingEndpoints";

export type StatusColor = "success" | "warning" | "error" | "default";

export function isAwaitingPayment(reservation: CoworkingReservationDto, now: number): boolean {
  return (
    reservation.status === "PendingPayment" &&
    reservation.holdUntil !== null &&
    new Date(reservation.holdUntil).getTime() > now
  );
}

export function isUpcoming(reservation: CoworkingReservationDto, now: number): boolean {
  if (new Date(reservation.endTime).getTime() <= now) return false;
  if (reservation.status === "PendingPayment") return isAwaitingPayment(reservation, now);
  if (reservation.status === "Pending") return new Date(reservation.startTime).getTime() > now;
  return reservation.status === "Confirmed";
}

export function statusLabel(reservation: CoworkingReservationDto, now: number): { label: string; color: StatusColor } {
  switch (reservation.status) {
    case "PendingPayment":
      return isAwaitingPayment(reservation, now)
        ? { label: "Esperando pago", color: "warning" }
        : { label: "Vencida", color: "default" };
    case "Pending":
      return new Date(reservation.startTime).getTime() <= now
        ? { label: "Vencida", color: "default" }
        : { label: "Esperando aprobación", color: "warning" };
    case "Confirmed":
      return new Date(reservation.endTime).getTime() <= now
        ? { label: "Terminada", color: "default" }
        : { label: "Confirmada", color: "success" };
    case "Rejected":
      return { label: "Rechazada", color: "error" };
    case "Cancelled":
      return { label: "Cancelada", color: "error" };
    case "Expired":
      return { label: "Vencida", color: "default" };
  }
}
