import { Button, Container, Stack, Typography } from "@mui/material";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import SectionTitle from "../components/SectionTitle";
import SpaceFilterBar from "../components/SpaceFilterBar";
import SpaceGrid from "../components/SpaceGrid";
import { useSpaceFilters } from "../hooks/useSpaceFilters";
import { useSpaces } from "../hooks/useSpaces";
import { applyFilters, emptyHint } from "../utils/filters";
import type { SpaceType } from "../services/coworkingEndpoints";

function scrollToSpaces() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("espacios")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}

export default function Explore() {
  const { spaces, loading, error, retry } = useSpaces();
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

  const pickType = (type: SpaceType) => {
    update({ type });
    scrollToSpaces();
  };

  return (
    <>
      <Hero spaces={spaces} onPick={pickType} />

      <SectionTitle
        id="espacios"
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
          onRetry={retry}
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

      <HowItWorks spaces={spaces} />
    </>
  );
}
