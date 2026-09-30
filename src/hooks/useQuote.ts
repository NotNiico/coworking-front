import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { getQuote, type QuoteDto } from "../services/coworkingEndpoints";
import { toServerTime } from "../utils/schedule";
import type { BookingSelection } from "./useBookingSelection";

interface QuoteResult {
  key: string;
  quote: QuoteDto | null;
  error: string | null;
}

export function useQuote(spaceId: number, selection: BookingSelection | null) {
  const date = selection?.date ?? null;
  const start = selection?.start ?? null;
  const duration = selection?.duration ?? null;
  const key = date !== null && start !== null && duration !== null ? `${date}|${start}|${duration}` : null;

  const [result, setResult] = useState<QuoteResult | null>(null);

  useEffect(() => {
    if (key === null || date === null || start === null || duration === null) return;
    let ignore = false;

    const load = async () => {
      try {
        const quote = await getQuote(spaceId, toServerTime(date, start), toServerTime(date, start + duration));
        if (!ignore) setResult({ key, quote, error: null });
      } catch (e) {
        if (ignore) return;
        const message = isAxiosError(e) ? (e.response?.data as { message?: string } | undefined)?.message : undefined;
        setResult({ key, quote: null, error: message ?? "No se pudo calcular el precio. Intentá nuevamente." });
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [spaceId, key, date, start, duration]);

  const current = result && result.key === key ? result : null;

  return {
    quote: current?.quote ?? null,
    error: current?.error ?? null,
    loading: key !== null && current === null,
  };
}

export type QuoteState = ReturnType<typeof useQuote>;
