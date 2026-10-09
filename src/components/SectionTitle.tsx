import { Box, Container, Stack, Typography } from "@mui/material";
import type { ElementType, ReactNode } from "react";

interface SectionTitleProps {
  id?: string;
  titleId?: string;
  children: ReactNode;
  aside?: ReactNode;
  component?: ElementType;
}

export default function SectionTitle({ id, titleId, children, aside, component = "h2" }: SectionTitleProps) {
  return (
    <Stack id={id} direction="row" sx={{ scrollMarginTop: 64 }}>
      <Box sx={{ flex: 1, bgcolor: "background.default" }} />
      <Container maxWidth="lg" disableGutters sx={{ display: "flex", flexShrink: 0 }}>
        <Typography
          id={titleId}
          variant="sectionTitle"
          component={component}
          sx={{ bgcolor: "background.default", pl: { xs: 2, sm: 3 }, pr: { xs: 3, md: 6 }, py: { xs: 2.5, md: 3.5 } }}
        >
          {children}
        </Typography>
        <Stack
          sx={{ flex: 1, bgcolor: "divider", alignItems: "flex-end", justifyContent: "center", px: { xs: 2, sm: 3 } }}
        >
          {aside}
        </Stack>
      </Container>
      <Box sx={{ flex: 1, bgcolor: "divider" }} />
    </Stack>
  );
}
