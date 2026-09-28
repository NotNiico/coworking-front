import { Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function NotFound() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
      <Stack spacing={3} sx={{ alignItems: "flex-start" }}>
        <Typography variant="pageTitle">No encontramos esta página.</Typography>
        <Typography variant="body1" color="text.secondary">
          Puede que el link esté mal escrito o que la página todavía no exista.
        </Typography>
        <Button component={RouterLink} to="/" variant="contained">
          Ir a Explorar
        </Button>
      </Stack>
    </Container>
  );
}
