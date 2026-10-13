import { lazy, Suspense, useMemo, useState } from "react";
import { Box, Button, Container, Dialog, Fab, Grid, Skeleton, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import MapOutlined from "@mui/icons-material/MapOutlined";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { useMapPreference } from "../hooks/useMapPreference";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useSpaceFilters } from "../hooks/useSpaceFilters";
import { applyFilters, emptyHint } from "../utils/filters";
import { groupByOrganization } from "../utils/location";
import LocationSearch from "./LocationSearch";
import SectionTitle from "./SectionTitle";
import SpaceFilterBar from "./SpaceFilterBar";
import SpaceGrid from "./SpaceGrid";

const SpacesMap = lazy(() => import("./SpacesMap"));

const MAP_HEIGHT = { md: 560, lg: 640 };
const COLUMNS_WITH_MAP = { xs: 12, lg: 6 };

interface SpacesProps {
  spaces: CoworkingSpaceDto[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
}

export default function Spaces({ spaces, loading, error, onRetry }: SpacesProps) {
  const { filters, update, clear, isFiltered } = useSpaceFilters();
  const desktop = useMediaQuery(useTheme().breakpoints.up("md"));
  const reduced = useReducedMotion();

  const visible = useMemo(() => applyFilters(spaces, filters), [spaces, filters]);
  const allPins = useMemo(() => groupByOrganization(spaces), [spaces]);
  const pins = useMemo(() => groupByOrganization(visible), [visible]);
  const ready = !loading && !error && spaces.length > 0;

  const map = useMapPreference(allPins.length > 1);
  const canShowMap = ready && desktop && allPins.length > 0;
  const showMap = canShowMap && map.open;
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [mobileMapOpen, setMobileMapOpen] = useState(false);

  const mobile = useMediaQuery(useTheme().breakpoints.down("md"));

  const showSpacesOf = (organization: number) => {
    update({ organization });
    setSelected(null);
    setExpanded(false);
    document.getElementById("espacios")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  const mapSearch = <LocationSearch floating value={filters.query} onChange={(query) => update({ query })} />;
  const mapProps = { pins, spaces: visible, selected, onSelect: setSelected, onShowSpaces: showSpacesOf };

  const count = !ready
    ? null
    : isFiltered
      ? `${visible.length} de ${spaces.length} espacios`
      : spaces.length === 1
        ? "1 espacio"
        : `${spaces.length} espacios`;

  const grid = (
    <SpaceGrid
      spaces={visible}
      loading={loading}
      error={error}
      onRetry={onRetry}
      columns={showMap ? COLUMNS_WITH_MAP : undefined}
      emptyState={
        isFiltered && (
          <Stack spacing={2} sx={{ alignItems: "flex-start", py: 6 }}>
            <Typography variant="h4" component="p">
              {emptyHint(spaces, filters)}
            </Typography>
            <Button variant="outlined" onClick={clear}>
              Quitar filtros
            </Button>
          </Stack>
        )
      }
    />
  );

  return (
    <Box component="section" aria-labelledby="espacios-titulo">
      <SectionTitle
        id="espacios"
        titleId="espacios-titulo"
        component="h1"
        aside={
          count && (
            <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
              <Typography variant="metaText" sx={{ color: "text.primary", fontWeight: 500 }} aria-live="polite">
                {count}
              </Typography>
              {canShowMap && (
                <Button
                  variant="text"
                  size="small"
                  startIcon={<MapOutlined />}
                  onClick={map.toggle}
                  aria-pressed={map.open}
                >
                  {map.open ? "Ocultar mapa" : "Ver en mapa"}
                </Button>
              )}
            </Stack>
          )
        }
      >
        Espacios
      </SectionTitle>

      <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 4 } }}>
        {ready && (
          <Stack sx={{ mb: 5 }}>
            <SpaceFilterBar spaces={spaces} filters={filters} onChange={update} />
          </Stack>
        )}

        {showMap ? (
          <Grid container spacing={4}>
            <Grid size={{ md: 7 }}>{grid}</Grid>
            <Grid size={{ md: 5 }}>
              <Box sx={{ position: "sticky", top: 88 }}>
                <Suspense fallback={<Skeleton variant="rectangular" sx={{ height: MAP_HEIGHT }} />}>
                  <SpacesMap {...mapProps} height={MAP_HEIGHT} expanded={false} onToggleExpanded={() => setExpanded(true)} />
                </Suspense>
              </Box>
            </Grid>
          </Grid>
        ) : (
          grid
        )}
      </Container>

      <Dialog
        fullScreen
        open={showMap && expanded}
        onClose={() => setExpanded(false)}
        aria-label="Mapa de espacios"
        slotProps={{ paper: { sx: { display: "flex", flexDirection: "column" } } }}
      >
        <Suspense fallback={null}>
          <SpacesMap {...mapProps} search={mapSearch} expanded onToggleExpanded={() => setExpanded(false)} />
        </Suspense>
      </Dialog>

      {mobile && ready && allPins.length > 0 && (
        <>
          <Fab
            color="primary"
            aria-label="Ver mapa"
            onClick={() => setMobileMapOpen(true)}
            sx={{ position: "fixed", bottom: { xs: 20, sm: 28 }, right: { xs: 20, sm: 28 }, zIndex: 50 }}
          >
            <MapOutlined />
          </Fab>

          <Dialog
            fullScreen
            open={mobileMapOpen}
            onClose={() => setMobileMapOpen(false)}
            aria-label="Mapa de espacios"
            slotProps={{ paper: { sx: { display: "flex", flexDirection: "column" } } }}
          >
            <Suspense fallback={null}>
              <SpacesMap {...mapProps} search={mapSearch} expanded onToggleExpanded={() => setMobileMapOpen(false)} />
            </Suspense>
          </Dialog>
        </>
      )}
    </Box>
  );
}
