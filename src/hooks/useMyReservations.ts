import { useCallback, useEffect, useState } from "react";
import { getMyReservations, type CoworkingReservationDto } from "../services/coworkingEndpoints";

export function useMyReservations(enabled: boolean) {
  const [reservations, setReservations] = useState<CoworkingReservationDto[] | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const reload = useCallback(() => {
    setError(false);
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let ignore = false;

    const load = async () => {
      try {
        const data = await getMyReservations();
        if (!ignore) setReservations(data);
      } catch {
        if (!ignore) setError(true);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [enabled, attempt]);

  return { reservations, loading: reservations === null && !error, error, reload };
}
