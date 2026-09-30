import { Avatar, Box, CardMedia, Container, Grid, List, ListItem, Stack, Typography } from "@mui/material";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import SectionTitle from "./SectionTitle";

const STEPS = [
  {
    title: "Elegí el espacio",
    text: "Filtrá por tipo y capacidad, y consultá fotos y precios sin necesidad de crear una cuenta.",
  },
  {
    title: "Elegí día y horario",
    text: "Consultá la disponibilidad y el precio final antes de reservar.",
  },
  {
    title: "Reservá y pagá",
    text: "Creá tu cuenta al momento de reservar y completá el pago. Si el espacio requiere aprobación y la empresa la rechaza, te devolvemos el importe total.",
  },
];

function photos(spaces: CoworkingSpaceDto[]): string[] {
  return spaces.flatMap((s) => (s.images[0] ? [s.images[0].url] : [])).slice(0, 2);
}

export default function HowItWorks({ spaces }: { spaces: CoworkingSpaceDto[] }) {
  const [back, front] = photos(spaces);

  return (
    <Box component="section" aria-labelledby="como-funciona-titulo" sx={{ mt: { xs: 10, md: 14 } }}>
      <SectionTitle id="como-funciona" titleId="como-funciona-titulo">
        Cómo funciona
      </SectionTitle>

      <Container maxWidth="lg" sx={{ pt: { xs: 5, md: 10 } }}>
        <Grid container spacing={{ xs: 6, md: 8 }} sx={{ alignItems: "center" }}>
          {back && (
            <Grid size={{ xs: 12, md: 5 }}>
              <Box sx={{ position: "relative", height: { xs: 260, sm: 360, md: 440 } }}>
                <CardMedia
                  component="img"
                  image={back}
                  alt=""
                  sx={{ position: "absolute", top: 0, right: 0, width: { xs: 220, sm: 300, md: 280, lg: 320 }, height: { xs: 190, sm: 260, md: 300 } }}
                />
                {front && (
                  <CardMedia
                    component="img"
                    image={front}
                    alt=""
                    sx={{ position: "absolute", bottom: 0, left: 0, width: { xs: 190, sm: 260, md: 240, lg: 270 }, height: { xs: 170, sm: 230, md: 260 } }}
                  />
                )}
              </Box>
            </Grid>
          )}

          <Grid size={{ xs: 12, md: back ? 7 : 12 }}>
            <List component="ol" disablePadding>
              {STEPS.map((step, i) => (
                <ListItem key={step.title} disableGutters sx={{ alignItems: "flex-start", py: { xs: 2.5, md: 3.5 } }}>
                  <Stack direction="row" spacing={{ xs: 2, md: 3 }} sx={{ alignItems: "baseline" }}>
                    <Avatar
                      aria-hidden
                      sx={{
                        width: 28,
                        height: 28,
                        fontSize: 13,
                        fontWeight: 600,
                        bgcolor: "transparent",
                        color: "text.primary",
                        border: 1,
                        borderColor: "text.primary",
                        flexShrink: 0,
                        alignSelf: { xs: "flex-start", md: "center" },
                      }}
                    >
                      {i + 1}
                    </Avatar>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={{ xs: 1, md: 4 }} sx={{ alignItems: { md: "center" } }}>
                      <Typography variant="h1" component="h3" sx={{ whiteSpace: { md: "nowrap" } }}>
                        {step.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 340 }}>
                        {step.text}
                      </Typography>
                    </Stack>
                  </Stack>
                </ListItem>
              ))}
            </List>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
