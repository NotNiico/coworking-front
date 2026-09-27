import { useCallback, useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { getSpace, type CoworkingSpaceDto } from "../services/coworkingEndpoints";

export type SpaceLoadError = "not-found" | "failed";

export function useSpace(id: number) {
  const [space, setSpace] = useState<CoworkingSpaceDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<SpaceLoadError | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      setError(null);
      if (!Number.isInteger(id) || id <= 0) {
        setSpace(null);
        setError("not-found");
        setLoading(false);
        return;
      }
      try {
        const data = await getSpace(id);
        if (!ignore) setSpace(data);
      } catch (e) {
        if (!ignore) {
          setSpace(null);
          setError(isAxiosError(e) && e.response?.status === 404 ? "not-found" : "failed");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [id, attempt]);

  return { space, loading, error, retry };
}
