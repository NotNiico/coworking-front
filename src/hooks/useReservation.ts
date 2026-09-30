import { useCallback, useEffect, useState } from "react";
import { getReservation, type CoworkingReservationDto } from "../services/coworkingEndpoints";
import { apiErrorStatus } from "../utils/apiError";

export type ReservationLoadError = "not-found" | "failed";

const POLL_MS = 5000;

export function isAwaitingPayment(reservation: CoworkingReservationDto, now: number): boolean {
  return (
    reservation.status === "PendingPayment" &&
    reservation.holdUntil !== null &&
    new Date(reservation.holdUntil).getTime() > now
  );
}

export function useReservation(id: number, enabled: boolean, now: number) {
  const [reservation, setReservation] = useState<CoworkingReservationDto | null>(null);
  const [error, setError] = useState<ReservationLoadError | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setError(null);
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let ignore = false;

    const load = async () => {
      if (!Number.isInteger(id) || id <= 0) {
        setError("not-found");
        return;
      }
      try {
        const data = await getReservation(id);
        if (!ignore) setReservation(data);
      } catch (e) {
        if (!ignore) setError(apiErrorStatus(e) === 404 ? "not-found" : "failed");
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [id, enabled, attempt]);

  const polling = reservation !== null && reservation.id === id && isAwaitingPayment(reservation, now);

  useEffect(() => {
    if (!polling) return;
    const timer = window.setTimeout(() => setAttempt((n) => n + 1), POLL_MS);
    return () => window.clearTimeout(timer);
  }, [polling, reservation]);

  const current = reservation && reservation.id === id ? reservation : null;

  return {
    reservation: current,
    loading: current === null && error === null,
    error,
    retry,
    replace: setReservation,
  };
}
