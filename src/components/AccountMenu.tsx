import { useState } from "react";
import { Button, Divider, ListItemText, Menu, MenuItem } from "@mui/material";
import KeyboardArrowDownRounded from "@mui/icons-material/KeyboardArrowDownRounded";
import { Link as RouterLink } from "react-router-dom";
import { useAuth } from "../context/auth";

export default function AccountMenu() {
  const { user, isLoading, logout } = useAuth();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  if (isLoading) return null;

  if (!user) {
    return (
      <Button
        component={RouterLink}
        to="/login"
        variant="contained"
        sx={{ alignSelf: "stretch", borderRadius: 0, px: { xs: 2.5, sm: 3.5 } }}
      >
        Ingresar
      </Button>
    );
  }

  const firstName = user.fullName.split(" ")[0];

  return (
    <>
      <Button
        variant="text"
        endIcon={<KeyboardArrowDownRounded />}
        onClick={(e) => setAnchor(e.currentTarget)}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        sx={{ mr: { xs: 1.5, sm: 3 } }}
      >
        {firstName}
      </Button>
      <Menu
        anchorEl={anchor}
        open={anchor !== null}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <ListItemText primary={user.fullName} secondary={user.email} sx={{ px: 2, py: 1 }} />
        <Divider />
        <MenuItem component={RouterLink} to="/mis-reservas" onClick={() => setAnchor(null)}>
          Mis reservas
        </MenuItem>
        <MenuItem component={RouterLink} to="/perfil" onClick={() => setAnchor(null)}>
          Mi perfil
        </MenuItem>
        <MenuItem
          onClick={async () => {
            setAnchor(null);
            await logout();
          }}
        >
          Cerrar sesión
        </MenuItem>
      </Menu>
    </>
  );
}
