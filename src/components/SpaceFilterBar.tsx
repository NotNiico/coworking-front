import { useState } from "react";
import {
  Badge,
  Box,
  Button,
  Checkbox,
  Chip,
  FormControlLabel,
  FormGroup,
  MenuItem,
  Popover,
  Select,
  Slider,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import TuneRounded from "@mui/icons-material/TuneRounded";
import type { CoworkingSpaceDto, SpaceType } from "../services/coworkingEndpoints";
import {
  capacityLabel,
  INDIVIDUAL,
  moreFiltersCount,
  SORT_OPTIONS,
  type SortKey,
  type SpaceFilters,
} from "../utils/filters";
import { formatPesos } from "../utils/format";
import LocationSearch from "./LocationSearch";

interface SpaceFilterBarProps {
  spaces: CoworkingSpaceDto[];
  filters: SpaceFilters;
  onChange: (patch: Partial<SpaceFilters>) => void;
}

const GROUP_SIZES = [2, 4, 6, 8, 10, 15, 20, 30, 50, 100];
const PRICE_STEP = 1000;

interface PillSelectProps<T extends string | number> {
  label: string;
  value: T | "";
  options: { value: T; label: string }[];
  onChange: (value: T | null) => void;
  emptyLabel?: string;
}

function PillSelect<T extends string | number>({ label, value, options, onChange, emptyLabel }: PillSelectProps<T>) {
  return (
    <Select
      size="small"
      displayEmpty
      value={value}
      inputProps={{ "aria-label": label }}
      onChange={(e) => onChange(e.target.value === "" ? null : (e.target.value as T))}
      renderValue={(v) => (v === "" ? label : options.find((o) => o.value === v)?.label)}
      sx={{ minWidth: 150, color: value === "" ? "text.secondary" : "text.primary" }}
    >
      {emptyLabel && <MenuItem value="">{emptyLabel}</MenuItem>}
      {options.map((o) => (
        <MenuItem key={o.value} value={o.value}>
          {o.label}
        </MenuItem>
      ))}
    </Select>
  );
}

export default function SpaceFilterBar({ spaces, filters, onChange }: SpaceFilterBarProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  const types = [...new Set(spaces.map((s) => s.type))] as SpaceType[];
  const maxCapacity = Math.max(1, ...spaces.map((s) => s.capacity));
  const capacityOptions = [
    ...(spaces.some((s) => s.capacity === INDIVIDUAL) ? [INDIVIDUAL] : []),
    ...GROUP_SIZES.filter((n) => n <= maxCapacity),
  ];

  const prices = spaces.map((s) => s.hourlyPrice);
  const priceMin = Math.floor(Math.min(...prices) / PRICE_STEP) * PRICE_STEP;
  const priceMax = Math.ceil(Math.max(...prices) / PRICE_STEP) * PRICE_STEP;
  const [draftPrice, setDraftPrice] = useState<number | null>(null);
  const priceValue = draftPrice ?? filters.maxPrice ?? priceMax;

  const extra = moreFiltersCount(filters);

  const active: { key: string; label: string; clear: Partial<SpaceFilters> }[] = [];
  const organizationName = spaces.find((s) => s.organizationId === filters.organization)?.organizationName;
  if (filters.organization && organizationName)
    active.push({ key: "org", label: organizationName, clear: { organization: null } });
  if (filters.type) active.push({ key: "tipo", label: filters.type, clear: { type: null } });
  if (filters.capacity)
    active.push({ key: "capacidad", label: capacityLabel(filters.capacity), clear: { capacity: null } });
  if (filters.maxPrice)
    active.push({ key: "precio", label: `Hasta ${formatPesos(filters.maxPrice)} / hora`, clear: { maxPrice: null } });
  if (filters.projector) active.push({ key: "proyector", label: "Proyector", clear: { projector: false } });
  if (filters.sound) active.push({ key: "sonido", label: "Sonido", clear: { sound: false } });
  if (filters.instant) active.push({ key: "instantanea", label: "Reserva instantánea", clear: { instant: false } });

  return (
    <Stack spacing={2}>
      <Stack sx={{ alignItems: { xs: "stretch", sm: "center" }, pb: 1 }}>
        <Box sx={{ width: { sm: 560 } }}>
          <LocationSearch value={filters.query} onChange={(query) => onChange({ query })} />
        </Box>
      </Stack>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 2, md: 4 }}
        sx={{ alignItems: { md: "center" }, justifyContent: "space-between" }}
      >
        <Stack direction="row" spacing={1.5} useFlexGap role="group" aria-label="Filtros" sx={{ flexWrap: "wrap" }}>
          {types.length > 1 && (
            <PillSelect
              label="Tipo de espacio"
              emptyLabel="Cualquier tipo"
              value={filters.type ?? ""}
              options={types.map((t) => ({ value: t, label: t }))}
              onChange={(type) => onChange({ type })}
            />
          )}
          {capacityOptions.length > 0 && (
            <PillSelect
              label="Capacidad"
              emptyLabel="Cualquier capacidad"
              value={filters.capacity ?? ""}
              options={capacityOptions.map((n) => ({ value: n, label: capacityLabel(n) }))}
              onChange={(capacity) => onChange({ capacity })}
            />
          )}
          <Badge badgeContent={extra} color="secondary" invisible={extra === 0}>
            <Button
              variant="outlined"
              startIcon={<TuneRounded />}
              onClick={(e) => setAnchor(e.currentTarget)}
              aria-haspopup="dialog"
            >
              Más filtros
            </Button>
          </Badge>
        </Stack>

        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Typography variant="metaText" aria-hidden sx={{ whiteSpace: "nowrap" }}>
            Ordenar por
          </Typography>
          <PillSelect
            label="Ordenar por"
            value={filters.sort}
            options={SORT_OPTIONS}
            onChange={(sort) => onChange({ sort: (sort ?? "recomendados") as SortKey })}
          />
        </Stack>
      </Stack>

      {active.length > 0 && (
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap", alignItems: "center" }}>
          {active.map((f) => (
            <Chip key={f.key} label={f.label} onDelete={() => onChange(f.clear)} />
          ))}
          <Button variant="text" size="small" onClick={() => onChange(Object.assign({}, ...active.map((f) => f.clear)))}>
            Quitar todo
          </Button>
        </Stack>
      )}

      <Popover
        open={anchor !== null}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{ paper: { sx: { mt: 1, p: 3, width: 320, border: 1, borderColor: "divider", borderRadius: 3 } } }}
      >
        <Stack spacing={3}>
          {priceMax > priceMin && (
            <Stack spacing={1}>
              <Typography variant="h6">Precio por hora</Typography>
              <Typography variant="body2" color="text.secondary">
                Hasta {formatPesos(priceValue)}
              </Typography>
              <Slider
                value={priceValue}
                min={priceMin}
                max={priceMax}
                step={PRICE_STEP}
                aria-label="Precio máximo por hora"
                getAriaValueText={formatPesos}
                onChange={(_, v) => setDraftPrice(v as number)}
                onChangeCommitted={(_, v) => {
                  setDraftPrice(null);
                  onChange({ maxPrice: (v as number) >= priceMax ? null : (v as number) });
                }}
              />
            </Stack>
          )}

          <Stack spacing={0.5}>
            <Typography variant="h6">Servicios</Typography>
            <FormGroup>
              <FormControlLabel
                control={<Checkbox checked={filters.projector} onChange={(e) => onChange({ projector: e.target.checked })} />}
                label="Proyector"
              />
              <FormControlLabel
                control={<Checkbox checked={filters.sound} onChange={(e) => onChange({ sound: e.target.checked })} />}
                label="Sonido"
              />
            </FormGroup>
          </Stack>

          <FormControlLabel
            control={<Switch checked={filters.instant} onChange={(e) => onChange({ instant: e.target.checked })} />}
            label="Solo reserva instantánea"
          />
        </Stack>
      </Popover>
    </Stack>
  );
}
