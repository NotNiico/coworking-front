import { Avatar, Button, IconButton, Paper, Stack, Typography } from "@mui/material";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import { formatPesos, TYPE_PLURAL } from "../utils/format";
import type { OrganizationPin } from "../utils/location";

function typesLine(pin: OrganizationPin): string {
  const words = pin.types.map((t) => TYPE_PLURAL[t]);
  const text = words.length > 1 ? `${words.slice(0, -1).join(", ")} y ${words[words.length - 1]}` : words[0];
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function summary(pin: OrganizationPin): string {
  const price = formatPesos(pin.minHourlyPrice);
  return pin.spaceCount === 1 ? `1 espacio · ${price} la hora` : `${pin.spaceCount} espacios · desde ${price} la hora`;
}

interface OrganizationCardProps {
  pin: OrganizationPin;
  onClose: () => void;
  onShowSpaces: () => void;
}

export default function OrganizationCard({ pin, onClose, onShowSpaces }: OrganizationCardProps) {
  const address = [pin.location.address, pin.location.neighborhood].filter(Boolean).join(" · ");

  return (
    <Paper
      role="dialog"
      aria-label={pin.organizationName}
      sx={{
        position: "absolute",
        left: 12,
        bottom: 12,
        zIndex: 1000,
        width: 300,
        p: 2.5,
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <Stack spacing={1.5}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start", gap: 1 }}>
          <Stack spacing={0.25} sx={{ minWidth: 0 }}>
            <Typography variant="h5" component="h3">
              {pin.organizationName}
            </Typography>
            {address && <Typography variant="metaText">{address}</Typography>}
          </Stack>
          <IconButton size="small" onClick={onClose} aria-label="Cerrar" sx={{ mt: -0.5, mr: -0.5 }}>
            <CloseRounded fontSize="small" />
          </IconButton>
        </Stack>

        <Stack spacing={0.25}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {summary(pin)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {typesLine(pin)}
          </Typography>
        </Stack>

        {pin.thumbnails.length > 0 && (
          <Stack direction="row" spacing={1}>
            {pin.thumbnails.map((url) => (
              <Avatar key={url} src={url} alt="" variant="rounded" sx={{ width: 56, height: 56 }} />
            ))}
          </Stack>
        )}

        <Button variant="contained" endIcon={<ArrowForwardRounded />} onClick={onShowSpaces} sx={{ alignSelf: "flex-start" }}>
          Ver espacios
        </Button>
      </Stack>
    </Paper>
  );
}
