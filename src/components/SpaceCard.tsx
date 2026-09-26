import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import CheckRounded from "@mui/icons-material/CheckRounded";
import GroupsRounded from "@mui/icons-material/GroupsRounded";
import PersonRounded from "@mui/icons-material/PersonRounded";
import ScheduleRounded from "@mui/icons-material/ScheduleRounded";
import TvRounded from "@mui/icons-material/TvRounded";
import VolumeUpRounded from "@mui/icons-material/VolumeUpRounded";
import { Link as RouterLink } from "react-router-dom";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { fonts } from "../theme/primitives";
import { BOOKING_MODE, capacityText, isSinglePerson, priceLines } from "../utils/format";

const ICON = { fontSize: 16 };

export default function SpaceCard({ space }: { space: CoworkingSpaceDto }) {
  const image = space.images[0];
  const price = priceLines(space);
  const mode = space.requiresApproval ? BOOKING_MODE.approval : BOOKING_MODE.instant;
  const CapacityIcon = isSinglePerson(space.type, space.capacity) ? PersonRounded : GroupsRounded;

  return (
    <Card>
      <CardActionArea component={RouterLink} to={`/spaces/${space.id}`}>
        <Box className="space-card-media" sx={{ position: "relative", overflow: "hidden" }}>
          {image ? (
            <CardMedia
              component="img"
              image={image.url}
              alt={space.name}
              loading="lazy"
              sx={{ aspectRatio: "3 / 2" }}
            />
          ) : (
            <CardMedia
              component="div"
              role="img"
              aria-label={`${space.name}, sin foto`}
              sx={{ aspectRatio: "3 / 2", display: "grid", placeItems: "center" }}
            >
              <Typography sx={{ fontFamily: fonts.display, fontSize: 28, lineHeight: "32px", color: "secondary.main" }}>
                {space.type}
              </Typography>
            </CardMedia>
          )}
          <Typography
            component="span"
            className="space-card-cta"
            sx={{ position: "absolute", right: 16, bottom: 14, fontSize: 14, lineHeight: "20px", fontWeight: 600 }}
          >
            Ver →
          </Typography>
        </Box>

        <CardContent>
          <Typography variant="metaText" sx={{ display: "block" }}>
            {space.organizationName}
          </Typography>

          <Typography variant="h5" component="h3" className="space-card-name" sx={{ mt: 0.5 }}>
            {space.name}
          </Typography>

          <Stack direction="row" spacing={2} sx={{ mt: 1, color: "text.secondary" }}>
            <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
              <CapacityIcon sx={ICON} />
              <Typography variant="body2">{capacityText(space.type, space.capacity)}</Typography>
            </Stack>
            {space.hasProjector && (
              <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                <TvRounded sx={ICON} />
                <Typography variant="body2">Proyector</Typography>
              </Stack>
            )}
            {space.hasSound && (
              <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                <VolumeUpRounded sx={ICON} />
                <Typography variant="body2">Sonido</Typography>
              </Stack>
            )}
          </Stack>

          <Typography sx={{ mt: 1.5, fontSize: 15, lineHeight: "22px", fontWeight: 700 }}>
            {price.main}
            {price.secondary && (
              <Typography component="span" variant="metaText" sx={{ ml: 1.25 }}>
                {price.secondary}
              </Typography>
            )}
          </Typography>

          <Tooltip title={mode.help} placement="bottom-start" enterDelay={300}>
            <Stack
              direction="row"
              spacing={0.75}
              sx={{ mt: 1, alignItems: "center", width: "fit-content", color: space.requiresApproval ? "text.secondary" : "secondary.main" }}
            >
              {space.requiresApproval ? <ScheduleRounded sx={ICON} /> : <CheckRounded sx={ICON} />}
              <Typography variant="metaText" sx={{ color: "inherit", fontWeight: 500 }}>
                {mode.label}
              </Typography>
            </Stack>
          </Tooltip>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
