import { Container, Stack, Typography } from "@mui/material";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <Container component="footer" maxWidth="lg" sx={{ mt: 12, py: 5, borderTop: 1, borderColor: "divider" }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ alignItems: { xs: "flex-start", sm: "center" }, justifyContent: "space-between" }}
      >
        <Wordmark compact />
        <Typography variant="metaText">
          ¿Tenes espacios para publicar? Se cargan desde el panel de tu empresa.
        </Typography>
        <Typography variant="metaText">© {new Date().getFullYear()} Optimeet</Typography>
      </Stack>
    </Container>
  );
}
