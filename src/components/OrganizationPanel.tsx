import { Box, CardMedia, Divider, IconButton, List, ListItemButton, Paper, Stack, Typography } from "@mui/material";
import CloseRounded from "@mui/icons-material/CloseRounded";
import { Link as RouterLink, useLocation } from "react-router-dom";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { fonts } from "../theme/primitives";
import { priceLines } from "../utils/format";
import { pinSummary, type OrganizationPin } from "../utils/location";
import SpaceFacts from "./SpaceFacts";

const THUMB = { width: 112, height: 75 };

function SpaceRow({ space, from }: { space: CoworkingSpaceDto; from: string }) {
  const image = space.images[0];
  const price = priceLines(space);

  return (
    <ListItemButton
      component={RouterLink}
      to={`/spaces/${space.id}`}
      state={{ from }}
      sx={{ alignItems: "flex-start", gap: 2, px: 2.5, py: 2 }}
    >
      {image ? (
        <CardMedia component="img" image={image.thumbnailUrl} alt="" sx={{ ...THUMB, flexShrink: 0, borderRadius: "8px" }} />
      ) : (
        <Box
          sx={{
            ...THUMB,
            flexShrink: 0,
            borderRadius: "8px",
            bgcolor: "divider",
            display: "grid",
            placeItems: "center",
          }}
        >
          <Typography sx={{ fontFamily: fonts.display, fontSize: 18, lineHeight: "20px", color: "secondary.main" }}>
            {space.type}
          </Typography>
        </Box>
      )}
      <Stack spacing={0.5} sx={{ minWidth: 0 }}>
        <Typography variant="h6" component="h4">
          {space.name}
        </Typography>
        <SpaceFacts space={space} />
        <Typography variant="body2" sx={{ fontWeight: 700 }}>
          {price.main}
        </Typography>
      </Stack>
    </ListItemButton>
  );
}

interface OrganizationPanelProps {
  pin: OrganizationPin;
  spaces: CoworkingSpaceDto[];
  onClose: () => void;
}

export default function OrganizationPanel({ pin, spaces, onClose }: OrganizationPanelProps) {
  const { search } = useLocation();
  const address = [pin.location.address, pin.location.neighborhood].filter(Boolean).join(" · ");

  return (
    <Paper
      role="dialog"
      aria-label={`Espacios de ${pin.organizationName}`}
      sx={{
        position: "absolute",
        top: 16,
        left: 16,
        bottom: 16,
        zIndex: 1000,
        width: { xs: 320, md: 380 },
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        borderRadius: 4,
        border: 1,
        borderColor: "divider",
        boxShadow: "0 8px 28px rgba(36, 34, 31, 0.18)",
      }}
    >
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start", gap: 1, p: 2.5 }}>
        <Stack spacing={0.5} sx={{ minWidth: 0 }}>
          <Typography variant="h4" component="h3">
            {pin.organizationName}
          </Typography>
          {address && <Typography variant="metaText">{address}</Typography>}
          <Typography variant="body2" sx={{ fontWeight: 600, pt: 0.5 }}>
            {pinSummary(pin)}
          </Typography>
        </Stack>
        <IconButton size="small" onClick={onClose} aria-label="Cerrar" sx={{ mt: -0.5, mr: -0.5 }}>
          <CloseRounded fontSize="small" />
        </IconButton>
      </Stack>
      <Divider />
      <List disablePadding sx={{ flex: 1, overflowY: "auto" }}>
        {spaces.map((space, i) => (
          <Box key={space.id}>
            {i > 0 && <Divider component="li" />}
            <SpaceRow space={space} from={search} />
          </Box>
        ))}
      </List>
    </Paper>
  );
}
