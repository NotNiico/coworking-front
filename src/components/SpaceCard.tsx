import { Card, CardActionArea, CardContent, CardMedia, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { fonts } from "../theme/primitives";
import { approvalLabel, capacityLabel, dailyLabel, hourlyLabel } from "../utils/format";

export default function SpaceCard({ space }: { space: CoworkingSpaceDto }) {
  const image = space.images[0];
  const daily = dailyLabel(space);

  return (
    <Card>
      <CardActionArea component={RouterLink} to={`/spaces/${space.id}`}>
        <CardContent>
          <Typography variant="metaText" sx={{ display: "block" }}>
            {space.organizationName}
          </Typography>
          <Typography sx={{ fontSize: 15, lineHeight: "22px", fontWeight: 700 }}>
            {hourlyLabel(space)}
            {daily && (
              <Typography component="span" variant="metaText" sx={{ ml: 1 }}>
                {daily}
              </Typography>
            )}
          </Typography>
        </CardContent>

        {image ? (
          <CardMedia
            component="img"
            image={image.thumbnailUrl}
            alt={space.name}
            loading="lazy"
            sx={{ aspectRatio: "3 / 2" }}
          />
        ) : (
          <CardMedia
            component="div"
            role="img"
            aria-label={`${space.name}, sin foto`}
            sx={{ aspectRatio: "3 / 2", display: "grid", placeItems: "center", bgcolor: "divider" }}
          >
            <Typography sx={{ fontFamily: fonts.display, fontSize: 28, lineHeight: "32px", color: "secondary.main" }}>
              {space.type}
            </Typography>
          </CardMedia>
        )}

        <CardContent>
          <Typography variant="h5" component="h3" className="space-card-name">
            {space.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {capacityLabel(space.type, space.capacity)}
          </Typography>
          <Typography
            variant="metaText"
            sx={{ display: "block", mt: 1, fontWeight: 500, color: space.requiresApproval ? "text.secondary" : "secondary.main" }}
          >
            {approvalLabel(space.requiresApproval)}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
