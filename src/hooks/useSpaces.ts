import { useCallback, useEffect, useState } from "react";
import { getSpaces, type CoworkingSpaceDto } from "../services/coworkingEndpoints";

export function useSpaces() {
  const [spaces, setSpaces] = useState<CoworkingSpaceDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await getSpaces();
        if (!ignore) setSpaces(data);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [attempt]);

  return { spaces, loading, error, retry };
}
