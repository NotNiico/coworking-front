import type {
  CoworkingSpaceDto,
  SpaceType,
} from "../services/coworkingEndpoints";
import { matchesQuery } from "./location";

export type SortKey =
  | "recomendados"
  | "precio-asc"
  | "precio-desc"
  | "capacidad";

export interface SpaceFilters {
  query: string;
  organization: number | null;
  type: SpaceType | null;
  capacity: number | null;
  maxPrice: number | null;
  projector: boolean;
  sound: boolean;
  instant: boolean;
  sort: SortKey;
}

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "recomendados", label: "Recomendados" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
  { value: "capacidad", label: "Más capacidad" },
];

export const INDIVIDUAL = 1;

const SPACE_TYPES: SpaceType[] = ["Sala", "Escritorio", "Auditorio"];

function positiveInt(value: string | null): number | null {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
}

export function parseFilters(params: URLSearchParams): SpaceFilters {
  const type = params.get("tipo") as SpaceType | null;
  const sort = params.get("orden") as SortKey | null;
  return {
    query: (params.get("buscar") ?? "").trim(),
    organization: positiveInt(params.get("org")),
    type: type && SPACE_TYPES.includes(type) ? type : null,
    capacity: positiveInt(params.get("capacidad")),
    maxPrice: positiveInt(params.get("precio")),
    projector: params.get("proyector") === "1",
    sound: params.get("sonido") === "1",
    instant: params.get("instantanea") === "1",
    sort:
      sort && SORT_OPTIONS.some((o) => o.value === sort)
        ? sort
        : "recomendados",
  };
}

export function writeFilters(f: SpaceFilters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.query) p.set("buscar", f.query);
  if (f.organization) p.set("org", String(f.organization));
  if (f.type) p.set("tipo", f.type);
  if (f.capacity) p.set("capacidad", String(f.capacity));
  if (f.maxPrice) p.set("precio", String(f.maxPrice));
  if (f.projector) p.set("proyector", "1");
  if (f.sound) p.set("sonido", "1");
  if (f.instant) p.set("instantanea", "1");
  if (f.sort !== "recomendados") p.set("orden", f.sort);
  return p;
}

export function capacityLabel(capacity: number): string {
  return capacity === INDIVIDUAL ? "Individual" : `${capacity} o más personas`;
}

function matchesCapacity(
  space: CoworkingSpaceDto,
  capacity: number | null,
): boolean {
  if (!capacity) return true;
  return capacity === INDIVIDUAL
    ? space.capacity === INDIVIDUAL
    : space.capacity >= capacity;
}

export function moreFiltersCount(f: SpaceFilters): number {
  return [f.maxPrice !== null, f.projector, f.sound, f.instant].filter(Boolean)
    .length;
}

export function isFiltering(f: SpaceFilters): boolean {
  return (
    f.query !== "" ||
    f.organization !== null ||
    f.type !== null ||
    f.capacity !== null ||
    moreFiltersCount(f) > 0
  );
}

export function applyFilters(
  spaces: CoworkingSpaceDto[],
  f: SpaceFilters,
): CoworkingSpaceDto[] {
  const out = spaces.filter(
    (s) =>
      matchesQuery(s, f.query) &&
      (!f.organization || s.organizationId === f.organization) &&
      (!f.type || s.type === f.type) &&
      matchesCapacity(s, f.capacity) &&
      (!f.maxPrice || s.hourlyPrice <= f.maxPrice) &&
      (!f.projector || s.hasProjector) &&
      (!f.sound || s.hasSound) &&
      (!f.instant || !s.requiresApproval),
  );

  if (f.sort === "precio-asc")
    out.sort((a, b) => a.hourlyPrice - b.hourlyPrice);
  if (f.sort === "precio-desc")
    out.sort((a, b) => b.hourlyPrice - a.hourlyPrice);
  if (f.sort === "capacidad") out.sort((a, b) => b.capacity - a.capacity);
  return out;
}

export function emptyHint(
  spaces: CoworkingSpaceDto[],
  f: SpaceFilters,
): string {
  if (f.query && !spaces.some((s) => matchesQuery(s, f.query))) {
    return `Ningún espacio coincide con «${f.query}».`;
  }
  if (
    f.capacity === INDIVIDUAL &&
    !spaces.some((s) => s.capacity === INDIVIDUAL)
  ) {
    return "No hay espacios individuales disponibles. Podés buscar espacios para 2 o más personas.";
  }
  if (f.capacity && f.capacity > INDIVIDUAL) {
    const biggest = Math.max(...spaces.map((s) => s.capacity));
    if (biggest < f.capacity)
      return `No hay espacios con capacidad para ${f.capacity} personas. La capacidad máxima disponible es de ${biggest} personas.`;
  }
  if (f.maxPrice) {
    const cheapest = Math.min(...spaces.map((s) => s.hourlyPrice));
    if (cheapest > f.maxPrice)
      return "No hay espacios dentro de ese precio. Podés ampliar el precio máximo.";
  }
  return "No hay espacios que cumplan con todos los filtros seleccionados. Podés quitar alguno para ver más resultados.";
}
