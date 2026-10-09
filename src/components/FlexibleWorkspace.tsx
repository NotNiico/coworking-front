import { Box, CardMedia, Container, Grid, Skeleton, Stack, Typography } from "@mui/material";

const SCALE = { xs: 320 / 520, sm: 480 / 520, md: 380 / 520, lg: 1 };

function px(value: number) {
  return Object.fromEntries(Object.entries(SCALE).map(([bp, s]) => [bp, Math.round(value * s)]));
}

const SLOTS = [
  { left: 0, top: 40, width: 250, height: 290 },
  { left: 200, top: 0, width: 220, height: 200 },
  { left: 300, top: 160, width: 220, height: 250 },
  { left: 110, top: 290, width: 220, height: 170 },
];

function slotSx(i: number) {
  const slot = SLOTS[i];
  return {
    position: "absolute",
    left: px(slot.left),
    top: px(slot.top),
    width: px(slot.width),
    height: px(slot.height),
    border: "6px solid",
    borderColor: "background.default",
  } as const;
}

export default function FlexibleWorkspace({ images, loading }: { images: string[]; loading: boolean }) {
  const showGallery = loading || images.length > 0;

  return (
    <Box component="section" aria-labelledby="espacios-flexibles-titulo">
      <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 12 } }}>
        <Grid container spacing={{ xs: 6, md: 8 }} sx={{ alignItems: "center" }}>
          <Grid size={{ xs: 12, md: showGallery ? 6 : 12 }}>
            <Stack spacing={3} sx={{ maxWidth: 500 }}>
              <Typography variant="overline" color="text.secondary">
                Espacios flexibles
              </Typography>
              <Typography id="espacios-flexibles-titulo" variant="pageTitle" component="h2">
                Tu lugar de trabajo, cuando lo necesitás.
              </Typography>
              <Typography variant="subtitle1" color="text.secondary">
                Reservá salas de reunión, escritorios y auditorios por hora o por día. Para trabajar por tu
                cuenta, reunirte con tu equipo o recibir a tus clientes, sin contratos ni compromisos a largo
                plazo.
              </Typography>
            </Stack>
          </Grid>

          {showGallery && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Box aria-hidden sx={{ position: "relative", width: px(520), height: px(460), mx: "auto" }}>
                {loading
                  ? SLOTS.map((_, i) => <Skeleton key={i} variant="rectangular" sx={slotSx(i)} />)
                  : images.map((url, i) => <CardMedia key={url} component="img" image={url} alt="" sx={slotSx(i)} />)}
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
}
