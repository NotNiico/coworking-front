import { Button, Container, Link, Skeleton, Stack, Typography } from "@mui/material";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import { Link as RouterLink, useLocation, useParams } from "react-router-dom";
import SpaceGallery from "../components/SpaceGallery";
import SpaceHeader from "../components/SpaceHeader";
import { useSpace } from "../hooks/useSpace";

function BackToSpaces() {
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "";

  return (
    <Link
      component={RouterLink}
      to={`/${from}#espacios`}
      underline="hover"
      color="text.secondary"
      sx={{ display: "inline-flex", alignItems: "center", gap: 1, fontSize: 14, lineHeight: "20px", fontWeight: 500 }}
    >
      <ArrowBackRounded sx={{ fontSize: 18 }} />
      Espacios
    </Link>
  );
}

export default function SpaceDetail() {
  const { id } = useParams();
  const { space, loading, error, retry } = useSpace(Number(id));

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 5 } }}>
      <BackToSpaces />

      <Stack sx={{ mt: { xs: 3, md: 5 } }}>
        {loading && (
          <Stack spacing={2} aria-busy>
            <Skeleton width={180} height={25} />
            <Skeleton width={420} height={72} />
            <Skeleton width={320} height={25} />
          </Stack>
        )}

        {!loading && error === "not-found" && (
          <Stack spacing={2} sx={{ alignItems: "flex-start", py: 6 }}>
            <Typography variant="pageTitle">Este espacio ya no está publicado.</Typography>
            <Typography variant="body1" color="text.secondary">
              Puede que la empresa lo haya quitado o que el link esté mal escrito.
            </Typography>
            <Button component={RouterLink} to="/#espacios" variant="contained">
              Ver todos los espacios
            </Button>
          </Stack>
        )}

        {!loading && error === "failed" && (
          <Stack spacing={2} sx={{ alignItems: "flex-start", py: 6 }}>
            <Typography variant="h4" component="p">
              No pudimos cargar este espacio.
            </Typography>
            <Button variant="outlined" onClick={retry}>
              Reintentar
            </Button>
          </Stack>
        )}

        {space && (
          <Stack spacing={{ xs: 4, md: 5 }}>
            <SpaceHeader space={space} />
            <SpaceGallery space={space} />
          </Stack>
        )}
      </Stack>
    </Container>
  );
}
