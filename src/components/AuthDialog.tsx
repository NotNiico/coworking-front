import { useState } from "react";
import { Dialog, DialogContent, IconButton, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import CloseRounded from "@mui/icons-material/CloseRounded";
import AuthSwitch from "./AuthSwitch";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

type Mode = { kind: "register" } | { kind: "login"; email: string };

interface AuthDialogProps {
  open: boolean;
  summary: string | null;
  onClose: () => void;
  onAuthenticated: () => void;
}

export default function AuthDialog({ open, summary, onClose, onAuthenticated }: AuthDialogProps) {
  const fullScreen = useMediaQuery(useTheme().breakpoints.down("sm"));
  const [mode, setMode] = useState<Mode>({ kind: "register" });

  const title = mode.kind === "register" ? "Creá tu cuenta para reservar" : "Iniciá sesión para reservar";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      maxWidth="sm"
      fullWidth
      slotProps={{ transition: { onExited: () => setMode({ kind: "register" }) } }}
    >
      <DialogContent sx={{ p: { xs: 2.5, sm: 4 } }}>
        <Stack direction="row" spacing={2} sx={{ justifyContent: "space-between", alignItems: "flex-start", mb: 4 }}>
          <Stack spacing={1}>
            <Typography variant="sectionTitle" component="h2">
              {title}
            </Typography>
            {summary && (
              <Typography variant="body2" color="text.secondary">
                {summary}. Tu selección queda guardada.
              </Typography>
            )}
          </Stack>
          <IconButton onClick={onClose} aria-label="Cerrar" edge="end">
            <CloseRounded />
          </IconButton>
        </Stack>

        {mode.kind === "register" ? (
          <RegisterForm
            onRegistered={onAuthenticated}
            onSignInInstead={(email) => setMode({ kind: "login", email })}
            footer={
              <AuthSwitch prompt="¿Ya tenés cuenta?" label="Iniciar sesión" onClick={() => setMode({ kind: "login", email: "" })} />
            }
          />
        ) : (
          <LoginForm
            key={mode.email}
            initialEmail={mode.email}
            onSignedIn={onAuthenticated}
            footer={<AuthSwitch prompt="¿No tenés cuenta?" label="Crear cuenta" onClick={() => setMode({ kind: "register" })} />}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
