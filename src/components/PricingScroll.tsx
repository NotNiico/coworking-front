import { useRef } from "react";
import { Box, Container, Grid, Paper, Stack, Typography } from "@mui/material";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { formatPesos } from "../utils/format";
import type { PricingExample } from "../utils/homeSections";

const PIN_TOP = 112;

function Row({ label, value, struck = false }: { label: string; value: string; struck?: boolean }) {
  return (
    <Stack direction="row" sx={{ justifyContent: "space-between", gap: 2 }}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography
        variant="body2"
        sx={{ fontWeight: 600, textDecoration: struck ? "line-through" : "none", color: struck ? "text.secondary" : "text.primary" }}
      >
        {value}
      </Typography>
    </Stack>
  );
}

function Intro({ titleId }: { titleId?: string }) {
  return (
    <Stack spacing={3} sx={{ maxWidth: 480 }}>
      <Typography variant="overline" color="text.secondary">
        Por hora o por día
      </Typography>
      <Typography id={titleId} variant="pageTitle" component="h2">
        Pagás por hora, hasta el precio del día.
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        En los espacios que tienen precio por día, el total nunca lo supera: a partir de cierta cantidad de
        horas, el resto de la jornada no tiene costo adicional.
      </Typography>
    </Stack>
  );
}

export default function PricingScroll({ example }: { example: PricingExample }) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(trackRef, pinnedRef, PIN_TOP, !reduced);

  const { space, hourlyPrice, dailyPrice, dayHours, capHours } = example;
  const hours = 1 + Math.round(progress * (dayHours - 1));
  const subtotal = hours * hourlyPrice;
  const capped = hours >= capHours;

  return (
    <Box component="section" aria-labelledby="precio-titulo" sx={{ mt: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg" sx={{ display: { md: "none" }, mb: 5 }}>
        <Intro />
      </Container>
      <Box ref={trackRef} sx={{ height: reduced ? "auto" : { xs: 1100, md: 1600 } }}>
        <Box ref={pinnedRef} sx={{ position: reduced ? "static" : "sticky", top: PIN_TOP }}>
          <Container maxWidth="lg">
            <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: "center" }}>
              <Grid size={{ md: 6 }} sx={{ display: { xs: "none", md: "block" } }}>
                <Intro titleId="precio-titulo" />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 } }}>
                  <Stack spacing={3}>
                    <Typography variant="metaText">
                      Ejemplo: {space.name}, {space.organizationName}
                    </Typography>

                    <Stack spacing={0.5}>
                      <Typography variant="pageTitle" component="p" aria-live="polite">
                        {formatPesos(Math.min(subtotal, dailyPrice))}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {hours === 1 ? "1 hora" : `${hours} horas`}
                      </Typography>
                    </Stack>

                    <Stack spacing={1}>
                      <Stack direction="row" spacing={0.5} aria-hidden>
                        {Array.from({ length: dayHours }, (_, i) => (
                          <Box
                            key={i}
                            sx={{
                              flex: 1,
                              height: 36,
                              bgcolor: i >= hours ? "divider" : i >= capHours ? "secondary.main" : "text.primary",
                              transition: "background-color 150ms ease",
                            }}
                          />
                        ))}
                      </Stack>
                      <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                        <Typography variant="metaText">1 h</Typography>
                        <Typography variant="metaText">{dayHours} h</Typography>
                      </Stack>
                    </Stack>

                    <Stack spacing={1}>
                      <Row
                        label={`${hours} × ${formatPesos(hourlyPrice)}`}
                        value={formatPesos(subtotal)}
                        struck={subtotal > dailyPrice}
                      />
                      <Row label="Precio por día" value={formatPesos(dailyPrice)} />
                    </Stack>

                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: "secondary.main", opacity: capped ? 1 : 0, transition: "opacity 200ms ease" }}
                    >
                      Por el mismo precio te llevás el día completo.
                    </Typography>
                  </Stack>
                </Paper>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Box>
    </Box>
  );
}
