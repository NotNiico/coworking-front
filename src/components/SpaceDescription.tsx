import { Stack, Typography } from "@mui/material";

export default function SpaceDescription({ description }: { description: string }) {
  return (
    <Stack spacing={2}>
      <Typography variant="h3" component="h2">
        Sobre este espacio
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640, whiteSpace: "pre-line" }}>
        {description}
      </Typography>
    </Stack>
  );
}
