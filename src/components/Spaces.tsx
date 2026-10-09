import { Box, Button, Container, Stack, Typography } from "@mui/material";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { useSpaceFilters } from "../hooks/useSpaceFilters";
import { applyFilters, emptyHint } from "../utils/filters";
import SectionTitle from "./SectionTitle";
import SpaceFilterBar from "./SpaceFilterBar";
import SpaceGrid from "./SpaceGrid";

interface SpacesProps {
  spaces: CoworkingSpaceDto[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
}

export default function Spaces({ spaces, loading, error, onRetry }: SpacesProps) {
  const { filters, update, clear, isFiltered } = useSpaceFilters();

  const visible = applyFilters(spaces, filters);
  const ready = !loading && !error && spaces.length > 0;

  const count = !ready
    ? null
    : isFiltered
      ? `${visible.length} de ${spaces.length} espacios`
      : spaces.length === 1
        ? "1 espacio"
        : `${spaces.length} espacios`;

  return (
    <Box component="section" aria-labelledby="espacios-titulo">
      <SectionTitle
        id="espacios"
        titleId="espacios-titulo"
        component="h1"
        aside={
          count && (
            <Typography variant="metaText" sx={{ color: "text.primary", fontWeight: 500 }} aria-live="polite">
              {count}
            </Typography>
          )
        }
      >
        Espacios
      </SectionTitle>

      <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 4 } }}>
        {ready && (
          <Stack sx={{ mb: 5 }}>
            <SpaceFilterBar spaces={spaces} filters={filters} onChange={update} onClear={clear} isFiltered={isFiltered} />
          </Stack>
        )}

        <SpaceGrid
          spaces={visible}
          loading={loading}
          error={error}
          onRetry={onRetry}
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
      </Container>
    </Box>
  );
}
