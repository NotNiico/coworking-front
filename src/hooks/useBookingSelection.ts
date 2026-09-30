import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { getAvailability, type BusySlotDto, type CoworkingSpaceDto } from "../services/coworkingEndpoints";
import {
  buildDates,
  buildDurationOptions,
  buildSlots,
  busyIntervalsFor,
  formatMinutes,
  isClosed,
  scheduleFor,
  toMinutes,
  windowRangeServer,
  type Slot,
} from "../utils/schedule";

export const BOOKING_DAYS = 14;

export interface BookingSelection {
  date: string;
  duration: number;
  start: number;
}

function positiveInt(value: string | null): number | null {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
}

function timeParam(value: string | null): number | null {
  return value && /^\d{2}:\d{2}$/.test(value) ? toMinutes(value) : null;
}

export function useBookingSelection(space: CoworkingSpaceDto) {
  const [busy, setBusy] = useState<BusySlotDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [params, setParams] = useSearchParams();
  const location = useLocation();

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      setFailed(false);
      try {
        const { from, to } = windowRangeServer(BOOKING_DAYS);
        const data = await getAvailability(space.id, from, to);
        if (!ignore) setBusy(data.busySlots);
      } catch {
        if (!ignore) setFailed(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [space.id, attempt]);

  const reloadAvailability = useCallback(() => setAttempt((n) => n + 1), []);

  const write = useCallback(
    (patch: Record<string, string | null>) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [key, value] of Object.entries(patch)) {
            if (value === null) next.delete(key);
            else next.set(key, value);
          }
          return next;
        },
        { replace: true, state: location.state },
      ),
    [setParams, location.state],
  );

  const days = useMemo(
    () => buildDates(BOOKING_DAYS).map((d) => ({ ...d, closed: isClosed(space.businessHours, d.dow) })),
    [space.businessHours],
  );

  const pickedDate = params.get("fecha");
  const date = days.find((d) => d.iso === pickedDate && !d.closed)?.iso ?? days.find((d) => !d.closed)?.iso ?? null;
  const day = days.find((d) => d.iso === date) ?? null;
  const hours = day ? scheduleFor(space.businessHours, day.dow) : undefined;
  const openMinutes = hours?.isOpen ? toMinutes(hours.openTime) : 0;
  const closeMinutes = hours?.isOpen ? toMinutes(hours.closeTime) : 0;

  const durations = useMemo(
    () => buildDurationOptions(space.minDurationMinutes, space.maxDurationMinutes, closeMinutes - openMinutes),
    [space.minDurationMinutes, space.maxDurationMinutes, openMinutes, closeMinutes],
  );

  const pickedDuration = positiveInt(params.get("duracion"));
  const duration = pickedDuration !== null && durations.includes(pickedDuration) ? pickedDuration : null;

  const slots: Slot[] = useMemo(() => {
    if (!date || duration === null) return [];
    const intervals = busyIntervalsFor(date, busy.map((b) => ({ ...b, quantity: null })));
    return buildSlots({
      dateStr: date,
      duration,
      step: space.minDurationMinutes,
      openMinutes,
      closeMinutes,
      intervals,
      totalUnits: 1,
      quantity: 1,
      showUnits: false,
    });
  }, [date, duration, busy, space.minDurationMinutes, openMinutes, closeMinutes]);

  const pickedStart = timeParam(params.get("inicio"));
  const start = pickedStart !== null && slots.some((s) => s.start === pickedStart) ? pickedStart : null;

  const selection: BookingSelection | null =
    date && duration !== null && start !== null ? { date, duration, start } : null;

  return {
    loading,
    failed,
    reloadAvailability,
    days,
    date,
    selectDate: (iso: string) => write({ fecha: iso, inicio: null }),
    durations,
    duration,
    selectDuration: (minutes: number) => write({ duracion: String(minutes), inicio: null }),
    slots,
    start,
    selectStart: (minutes: number) => write({ fecha: date, inicio: formatMinutes(minutes) }),
    selectFullDay: (minutes: number) =>
      write({ fecha: date, duracion: String(minutes), inicio: formatMinutes(openMinutes) }),
    selection,
  };
}

export type BookingState = ReturnType<typeof useBookingSelection>;
