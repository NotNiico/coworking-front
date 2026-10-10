import { useEffect, useRef, useState } from "react";
import { ArrowRightAlt } from "@mui/icons-material";
import { Box, CardMedia, Container, Link, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import type { SpaceType } from "../services/coworkingEndpoints";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { formatPesos, TYPE_PLURAL } from "../utils/format";
import type { TypeSummary } from "../utils/homeSections";

const PIN_TOP = 96;

const TYPE_COPY: Record<SpaceType, { title: string; text: string }> = {
  Escritorio: {
    title: "Escritorios",
    text: "Un puesto propio para concentrarte, por unas horas o la jornada completa.",
  },
  Sala: {
    title: "Salas",
    text: "Para reuniones de equipo, entrevistas o presentaciones a clientes.",
  },
  Auditorio: {
    title: "Auditorios",
    text: "Para charlas, capacitaciones y eventos con público.",
  },
};

function meta(summary: TypeSummary): string {
  const count = summary.count === 1 ? "1 espacio" : `${summary.count} espacios`;
  const capacity =
    summary.type === "Escritorio" || summary.maxCapacity <= 1 ? "1 persona" : `hasta ${summary.maxCapacity} personas`;
  return `${count} · ${capacity} · desde ${formatPesos(summary.minHourlyPrice)} / hora`;
}

function TypeCard({ summary, image }: { summary: TypeSummary; image?: string }) {
  const copy = TYPE_COPY[summary.type];
  return (
    <Stack spacing={2.5} sx={{ width: { xs: 280, sm: 400, md: 520 }, flexShrink: 0 }}>
      {image ? (
        <CardMedia component="img" image={image} alt="" sx={{ height: { xs: 200, sm: 280, md: 340 } }} />
      ) : (
        <Box sx={{ height: { xs: 200, sm: 280, md: 340 }, bgcolor: "divider" }} />
      )}
      <Stack spacing={1}>
        <Typography variant="sectionTitle" component="h3">
          {copy.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {copy.text}
        </Typography>
        <Typography variant="metaText">{meta(summary)}</Typography>
      </Stack>
      <Link
        component={RouterLink}
        to={`/espacios?tipo=${summary.type}`}
        underline="hover"
        sx={{ display: "inline-flex", alignItems: "center", gap: 1, fontSize: 15, fontWeight: 600, alignSelf: "flex-start" }}
      >
        Ver {TYPE_PLURAL[summary.type]}
        <ArrowRightAlt />
      </Link>
    </Stack>
  );
}

export default function SpaceTypesScroll({
  summaries,
  images,
}: {
  summaries: TypeSummary[];
  images: Partial<Record<SpaceType, string>>;
}) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const pinned = !reduced && distance > 0;
  const progress = useScrollProgress(trackRef, pinnedRef, PIN_TOP, pinned);

  useEffect(() => {
    const viewport = viewportRef.current;
    const rail = railRef.current;
    if (!viewport || !rail) return;
    const observer = new ResizeObserver(() => setDistance(Math.max(0, rail.scrollWidth - viewport.clientWidth)));
    observer.observe(viewport);
    observer.observe(rail);
    return () => observer.disconnect();
  }, []);

  const title = summaries.length === 3 ? "Tres formas de trabajar." : "Elegí cómo trabajar.";

  return (
    <Box component="section" aria-labelledby="tipos-titulo" sx={{ mt: { xs: 10, md: 14 } }}>
      <Box ref={trackRef} sx={{ height: pinned ? { xs: 1300, md: 1500 } : "auto" }}>
        <Box ref={pinnedRef} sx={{ position: pinned ? "sticky" : "static", top: PIN_TOP }}>
          <Container maxWidth="lg">
            <Stack spacing={3} sx={{ maxWidth: 560, mb: { xs: 4, md: 6 } }}>
              <Typography variant="overline" color="text.secondary">
                Tipos de espacio
              </Typography>
              <Typography id="tipos-titulo" variant="pageTitle" component="h2">
                {title}
              </Typography>
            </Stack>

            <Box ref={viewportRef} sx={{ overflowX: reduced ? "auto" : "hidden" }}>
              <Stack
                ref={railRef}
                direction="row"
                spacing={{ xs: 3, md: 4 }}
                sx={{ width: "max-content", transform: pinned ? `translateX(${-progress * distance}px)` : "none" }}
              >
                {summaries.map((summary) => (
                  <TypeCard key={summary.type} summary={summary} image={images[summary.type]} />
                ))}
              </Stack>
            </Box>

            {pinned && (
              <Box aria-hidden sx={{ mt: 4, height: "2px", bgcolor: "divider" }}>
                <Box
                  sx={{
                    height: "2px",
                    bgcolor: "text.primary",
                    transformOrigin: "left",
                    transform: `scaleX(${progress})`,
                  }}
                />
              </Box>
            )}
          </Container>
        </Box>
      </Box>
    </Box>
  );
}
