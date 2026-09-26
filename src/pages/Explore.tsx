import { ArrowRightAlt } from "@mui/icons-material";
import { Container, Link, Stack, Typography } from "@mui/material";
import SpaceGrid from "../components/SpaceGrid";
import { useSpaces } from "../hooks/useSpaces";

export default function Explore() {
  const { spaces, loading, error, retry } = useSpaces();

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

      <Container id="espacios" maxWidth="lg" sx={{ scrollMarginTop: 80 }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: "baseline", mb: 5 }}>
          <Typography variant="sectionTitle">Espacios</Typography>
          {!loading && !error && spaces.length > 0 && (
            <Typography variant="metaText">
              {spaces.length === 1 ? "1 publicado" : `${spaces.length} publicados`}
            </Typography>
          )}
        </Stack>
        <SpaceGrid spaces={spaces} loading={loading} error={error} onRetry={retry} />
      </Container>
    </>
  );
}
