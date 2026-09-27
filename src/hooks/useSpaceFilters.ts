import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { isFiltering, parseFilters, writeFilters, type SpaceFilters } from "../utils/filters";

export function useSpaceFilters() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(params), [params]);

  const update = useCallback(
    (patch: Partial<SpaceFilters>) =>
      setParams((prev) => writeFilters({ ...parseFilters(prev), ...patch }), { replace: true }),
    [setParams],
  );

  const clear = useCallback(
    () => setParams((prev) => writeFilters({ ...parseFilters(new URLSearchParams()), sort: parseFilters(prev).sort }), { replace: true }),
    [setParams],
  );

  return { filters, update, clear, isFiltered: isFiltering(filters) };
}
