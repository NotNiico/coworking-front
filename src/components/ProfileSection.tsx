import type { ReactNode } from "react";
import { Paper, Stack, Typography } from "@mui/material";

interface ProfileSectionProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function ProfileSection({ title, description, children }: ProfileSectionProps) {
  return (
    <Paper variant="outlined" sx={{ borderRadius: 4, p: { xs: 2.5, sm: 4 } }}>
      <Stack spacing={0.75} sx={{ mb: 3 }}>
        <Typography variant="h3" component="h2">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Stack>
      {children}
    </Paper>
  );
}
