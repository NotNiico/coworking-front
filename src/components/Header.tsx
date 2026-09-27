import { AppBar, Button, Container, Link, Stack, Toolbar } from "@mui/material";
import { Link as RouterLink, NavLink } from "react-router-dom";
import Wordmark from "./Wordmark";

const NAV = [
  { label: "Explorar", to: "/", section: false },
  { label: "Como funciona", to: "/#como-funciona", section: true },
];

export default function Header() {
  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{ bgcolor: "background.default", borderBottom: 1, borderColor: "divider" }}
    >
      <Container maxWidth="lg" disableGutters sx={{ pl: { xs: 2.5, sm: 3, md: 4 } }}>
        <Toolbar disableGutters sx={{ minHeight: 64, gap: { xs: 2, md: 6 } }}>
          <Wordmark compact />

          <Stack
            component="nav"
            aria-label="Principal"
            direction="row"
            spacing={4}
            sx={{ display: { xs: "none", md: "flex" } }}
          >
            {NAV.map((item) => (
              <Link
                key={item.to}
                component={item.section ? RouterLink : NavLink}
                to={item.to}
                {...(item.section ? {} : { end: true })}
                underline="none"
                color="text.secondary"
                sx={{ fontSize: 14, fontWeight: 500, "&:hover, &.active": { color: "text.primary" } }}
              >
                {item.label}
              </Link>
            ))}
          </Stack>

          <Button
            component={RouterLink}
            to="/login"
            variant="contained"
            sx={{ ml: "auto", alignSelf: "stretch", borderRadius: 0, px: { xs: 2.5, sm: 3.5 } }}
          >
            Ingresar
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
