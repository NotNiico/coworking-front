import { useEffect, useMemo, useState } from "react";
import { getAvailability, type BusySlotDto, type CoworkingSpaceDto } from "../services/coworkingEndpoints";
import {
  buildDates,
  buildDurationOptions,
  buildSlots,
  busyIntervalsFor,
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

export function useBookingSelection(space: CoworkingSpaceDto) {
  const [busy, setBusy] = useState<BusySlotDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const [pickedDate, setPickedDate] = useState<string | null>(null);
  const [pickedDuration, setPickedDuration] = useState<number | null>(null);
  const [pickedStart, setPickedStart] = useState<number | null>(null);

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
  }, [space.id]);

  const days = useMemo(
    () => buildDates(BOOKING_DAYS).map((d) => ({ ...d, closed: isClosed(space.businessHours, d.dow) })),
    [space.businessHours],
  );

  const date = pickedDate ?? days.find((d) => !d.closed)?.iso ?? null;
  const day = days.find((d) => d.iso === date) ?? null;
  const hours = day ? scheduleFor(space.businessHours, day.dow) : undefined;
  const openMinutes = hours?.isOpen ? toMinutes(hours.openTime) : 0;
  const closeMinutes = hours?.isOpen ? toMinutes(hours.closeTime) : 0;

  const durations = useMemo(
    () => buildDurationOptions(space.minDurationMinutes, space.maxDurationMinutes, closeMinutes - openMinutes),
    [space.minDurationMinutes, space.maxDurationMinutes, openMinutes, closeMinutes],
  );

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

  const start = pickedStart !== null && slots.some((s) => s.start === pickedStart) ? pickedStart : null;

  const selection: BookingSelection | null =
    date && duration !== null && start !== null ? { date, duration, start } : null;

  return {
    loading,
    failed,
    days,
    date,
    selectDate: (iso: string) => {
      setPickedDate(iso);
      setPickedStart(null);
    },
    durations,
    duration,
    selectDuration: (minutes: number) => {
      setPickedDuration(minutes);
      setPickedStart(null);
    },
    slots,
    start,
    selectStart: setPickedStart,
    selection,
  };
}
