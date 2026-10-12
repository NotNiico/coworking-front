import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { fonts } from "../theme/primitives";
import { priceLines } from "../utils/format";
import { locationLine } from "../utils/location";
import BookingMode from "./BookingMode";
import SpaceFacts from "./SpaceFacts";

export default function SpaceCard({ space }: { space: CoworkingSpaceDto }) {
  const { search } = useLocation();
  const image = space.images[0];
  const price = priceLines(space);
  const where = locationLine(space.location);

  return (
    <Card>
      <CardActionArea
        component={RouterLink}
        to={`/spaces/${space.id}`}
        state={{ from: search }}
      >
        <Box
          className="space-card-media"
          sx={{ position: "relative", overflow: "hidden" }}
        >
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
              sx={{
                aspectRatio: "3 / 2",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontFamily: fonts.display,
                  fontSize: 28,
                  lineHeight: "32px",
                  color: "secondary.main",
                }}
              >
                {space.type}
              </Typography>
            </CardMedia>
          )}
          <Typography
            component="span"
            className="space-card-cta"
            sx={{
              position: "absolute",
              right: 16,
              bottom: 14,
              fontSize: 14,
              lineHeight: "20px",
              fontWeight: 600,
            }}
          >
            Ver →
          </Typography>
        </Box>

        <CardContent>
          <Typography variant="metaText" noWrap sx={{ display: "block" }}>
            {where
              ? `${space.organizationName}  ·  ${where}`
              : space.organizationName}
          </Typography>

          <Typography
            variant="h5"
            component="h3"
            className="space-card-name"
            sx={{ mt: 0.5 }}
          >
            {space.name}
          </Typography>

          <Stack sx={{ mt: 1 }}>
            <SpaceFacts space={space} />
          </Stack>

          <Typography
            sx={{ mt: 1.5, fontSize: 15, lineHeight: "22px", fontWeight: 700 }}
          >
            {price.main}
            {price.secondary && (
              <Typography component="span" variant="metaText" sx={{ ml: 1.25 }}>
                {price.secondary}
              </Typography>
            )}
          </Typography>

          <Stack sx={{ mt: 1 }}>
            <BookingMode requiresApproval={space.requiresApproval} />
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
