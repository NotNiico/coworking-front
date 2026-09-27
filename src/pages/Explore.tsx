import { ArrowRightAlt } from "@mui/icons-material";
import { Button, Container, Link, Stack, Typography } from "@mui/material";
import SectionTitle from "../components/SectionTitle";
import SpaceFilterBar from "../components/SpaceFilterBar";
import SpaceGrid from "../components/SpaceGrid";
import { useSpaceFilters } from "../hooks/useSpaceFilters";
import { useSpaces } from "../hooks/useSpaces";
import { applyFilters, emptyHint } from "../utils/filters";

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

  return (
    <>
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="display">Trabajá en un espacio pensado para vos.</Typography>
        <Link
          href="#espacios"
          underline="hover"
          sx={{ display: "inline-flex", alignItems: "center", gap: 1, mt: 4, fontSize: 16, lineHeight: "25px" }}
        >
          Explorá espacios
          <ArrowRightAlt />
        </Link>
      </Container>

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
    </>
  );
}
