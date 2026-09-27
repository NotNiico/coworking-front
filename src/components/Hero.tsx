import { ArrowRightAlt } from "@mui/icons-material";
import { Box, ButtonBase, CardMedia, Container, Grid, Link, Stack, Typography } from "@mui/material";
import type { CoworkingSpaceDto, SpaceType } from "../services/coworkingEndpoints";
import { useSpaceFilters } from "../hooks/useSpaceFilters";
import { TYPE_PLURAL } from "../utils/format";

function scrollToSpaces() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("espacios")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}

interface HeroPick {
  type: SpaceType;
  image: string;
  label: string;
}

type ThumbLayout = "label-start" | "label-below" | "label-end" | "stacked";

const LINE = 132;

const SLOTS: { position: Record<string, number>; width: number; layout: ThumbLayout }[] = [
  { position: { top: 8, right: 0 }, width: 180, layout: "label-start" },
  { position: { top: LINE + 8, left: 0 }, width: 150, layout: "label-below" },
  { position: { top: LINE * 2 + 12, left: 620 }, width: 180, layout: "label-end" },
];

function heroPicks(spaces: CoworkingSpaceDto[]): HeroPick[] {
  const picks: HeroPick[] = [];
  for (const space of spaces) {
    const image = space.images[0];
    if (!image || picks.some((p) => p.type === space.type)) continue;
    picks.push({ type: space.type, image: image.url, label: `Ver ${TYPE_PLURAL[space.type]}` });
    if (picks.length === SLOTS.length) break;
  }
  return picks;
}

const DIRECTION: Record<ThumbLayout, "row" | "row-reverse" | "column"> = {
  "label-start": "row-reverse",
  "label-end": "row",
  "label-below": "column",
  stacked: "column",
};

function Thumb({ pick, layout, width, onPick }: {
  pick: HeroPick;
  layout: ThumbLayout;
  width?: number;
  onPick: (type: SpaceType) => void;
}) {
  return (
    <ButtonBase
      onClick={() => onPick(pick.type)}
      sx={{
        display: "flex",
        flexDirection: DIRECTION[layout],
        alignItems: "flex-start",
        gap: 1.5,
        textAlign: "left",
        "&:hover .hero-thumb-label, &.Mui-focusVisible .hero-thumb-label": {
          textDecoration: "underline",
          textUnderlineOffset: "3px",
        },
      }}
    >
      <CardMedia component="img" image={pick.image} alt="" sx={{ width, aspectRatio: "3 / 2" }} />
      <Typography component="span" className="hero-thumb-label" sx={{ fontSize: 13, lineHeight: "19px", fontWeight: 600, whiteSpace: "nowrap" }}>
        {pick.label}
      </Typography>
    </ButtonBase>
  );
}

export default function Hero({ spaces }: { spaces: CoworkingSpaceDto[] }) {
  const { update } = useSpaceFilters();
  const picks = heroPicks(spaces);

  const onPick = (type: SpaceType) => {
    update({ type });
    scrollToSpaces();
  };

  return (
    <Box sx={{ bgcolor: "divider" }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 10 }, pb: { xs: 6, md: 8 } }}>
        <Box sx={{ position: "relative", minHeight: { lg: LINE * 3 + 16 } }}>
          <Typography variant="display">
            <Box component="span" sx={{ display: "block" }}>Trabajá en un</Box>
            <Box component="span" sx={{ display: "block", pl: { lg: "240px" } }}>espacio pensado</Box>
            <Box component="span" sx={{ display: "block" }}>para vos.</Box>
          </Typography>

          {picks.map((pick, i) => (
            <Box key={pick.type} sx={{ display: { xs: "none", lg: "block" }, position: "absolute", ...SLOTS[i].position }}>
              <Thumb pick={pick} layout={SLOTS[i].layout} width={SLOTS[i].width} onPick={onPick} />
            </Box>
          ))}
        </Box>

        {picks.length > 0 && (
          <Grid container spacing={2} sx={{ mt: 5, display: { lg: "none" } }}>
            {picks.map((pick) => (
              <Grid key={pick.type} size={{ xs: 6, sm: 12 / picks.length }}>
                <Thumb pick={pick} layout="stacked" onPick={onPick} />
              </Grid>
            ))}
          </Grid>
        )}

        <Stack direction="row" sx={{ mt: { xs: 5, lg: 6 } }}>
          <Link
            href="#espacios"
            underline="hover"
            sx={{ display: "inline-flex", alignItems: "center", gap: 1, fontSize: 16, lineHeight: "25px" }}
          >
            Explorá espacios
            <ArrowRightAlt />
          </Link>
        </Stack>
      </Container>
    </Box>
  );
}
