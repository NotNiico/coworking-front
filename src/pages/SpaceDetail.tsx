import { Button, Container, Divider, Grid, Link, Skeleton, Stack, Typography } from "@mui/material";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import { Link as RouterLink, useLocation, useParams } from "react-router-dom";
import BookingPanel from "../components/BookingPanel";
import SpaceDescription from "../components/SpaceDescription";
import SpaceGallery from "../components/SpaceGallery";
import SpaceHeader from "../components/SpaceHeader";
import SpaceLocation from "../components/SpaceLocation";
import SpaceRules from "../components/SpaceRules";
import WeeklySchedule from "../components/WeeklySchedule";
import { useSpace } from "../hooks/useSpace";
import { fullAddress } from "../utils/location";

function BackToSpaces() {
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "";

  return (
    <Link
      component={RouterLink}
      to={`/espacios${from}`}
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
              Es posible que la empresa lo haya retirado o que el enlace sea incorrecto.
            </Typography>
            <Button component={RouterLink} to="/espacios" variant="contained">
              Ver todos los espacios
            </Button>
          </Stack>
        )}

        {!loading && error === "failed" && (
          <Stack spacing={2} sx={{ alignItems: "flex-start", py: 6 }}>
            <Typography variant="h4" component="p">
              No se pudo cargar este espacio.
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
            <Grid container spacing={{ xs: 6, md: 8 }} sx={{ pt: { xs: 2, md: 3 } }}>
              <Grid size={{ xs: 12, md: 7 }}>
                <Stack spacing={5} divider={<Divider flexItem />}>
                  {space.description && <SpaceDescription description={space.description} />}
                  <WeeklySchedule space={space} />
                  {space.location && fullAddress(space.location) && <SpaceLocation location={space.location} />}
                  <SpaceRules requiresApproval={space.requiresApproval} />
                </Stack>
              </Grid>
              <Grid size={{ xs: 12, md: 5 }}>
                <BookingPanel space={space} />
              </Grid>
            </Grid>
          </Stack>
        )}
      </Stack>
    </Container>
  );
}
