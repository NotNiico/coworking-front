import { CardMedia, Dialog, IconButton, Stack, Typography } from "@mui/material";
import ChevronLeftRounded from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRounded from "@mui/icons-material/ChevronRightRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import { alpha } from "@mui/material/styles";
import type { KeyboardEvent } from "react";
import { common } from "../theme/primitives";
import type { SpaceImageDto } from "../services/coworkingEndpoints";

interface PhotoViewerProps {
  images: SpaceImageDto[];
  index: number | null;
  name: string;
  onChange: (index: number) => void;
  onClose: () => void;
}

const CONTROL = {
  color: "common.white",
  bgcolor: alpha(common.white, 0.08),
  "&:hover": { bgcolor: alpha(common.white, 0.16) },
};

export default function PhotoViewer({ images, index, name, onChange, onClose }: PhotoViewerProps) {
  const open = index !== null;
  const current = index ?? 0;
  const total = images.length;

  const go = (step: number) => onChange((current + step + total) % total);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={onClose}
      onKeyDown={onKeyDown}
      aria-label={`Fotos de ${name}`}
      slotProps={{ paper: { sx: { bgcolor: "primary.main" } } }}
    >
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", px: { xs: 2, md: 4 }, py: 2 }}>
        <Typography aria-live="polite" sx={{ color: "common.white", fontSize: 14, lineHeight: "20px", fontWeight: 500 }}>
          {current + 1} / {total}
        </Typography>
        <IconButton onClick={onClose} aria-label="Cerrar fotos" sx={CONTROL}>
          <CloseRounded />
        </IconButton>
      </Stack>

      <Stack
        direction="row"
        spacing={{ xs: 1, md: 3 }}
        sx={{ flex: 1, minHeight: 0, alignItems: "center", px: { xs: 1, md: 4 }, pb: { xs: 3, md: 5 } }}
      >
        {total > 1 && (
          <IconButton onClick={() => go(-1)} aria-label="Foto anterior" sx={CONTROL}>
            <ChevronLeftRounded />
          </IconButton>
        )}
        {open && (
          <CardMedia
            component="img"
            image={images[current].url}
            alt={`${name}, foto ${current + 1} de ${total}`}
            sx={{ flex: 1, minWidth: 0, alignSelf: "stretch", objectFit: "contain", bgcolor: "transparent" }}
          />
        )}
        {total > 1 && (
          <IconButton onClick={() => go(1)} aria-label="Foto siguiente" sx={CONTROL}>
            <ChevronRightRounded />
          </IconButton>
        )}
      </Stack>
    </Dialog>
  );
}
