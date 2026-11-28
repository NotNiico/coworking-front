import { useState, type FormEvent } from "react";
import { Alert, Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import PasswordField from "../components/PasswordField";
import { useAuth } from "../context/auth";
import { resetPassword } from "../services/authEndpoints";
import { apiErrorMessage, apiErrorStatus } from "../utils/apiError";
import { MAX_PASSWORD, MIN_PASSWORD, passwordLengthError } from "../utils/validation";

function Message({ title, text, action }: { title: string; text: string; action: { label: string; to: string } }) {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={2.5} sx={{ alignItems: "flex-start" }}>
        <Typography variant="pageTitle">{title}</Typography>
        <Typography variant="body1" color="text.secondary">
          {text}
        </Typography>
        <Button component={RouterLink} to={action.to} variant="contained" size="large">
          {action.label}
        </Button>
      </Stack>
    </Container>
  );
}

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const { user, logout } = useAuth();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [linkDead, setLinkDead] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!token || linkDead) {
    return (
      <Message
        title="El enlace no es válido"
        text="Es posible que haya vencido (tiene una validez de 1 hora) o que ya se haya utilizado. Solicitá un nuevo enlace para continuar."
        action={{ label: "Solicitar un nuevo enlace", to: "/olvide-mi-contrasena" }}
      />
    );
  }

  if (done) {
    return (
      <Message
        title="Contraseña actualizada"
        text="Ya podés iniciar sesión con tu nueva contraseña."
        action={{ label: "Iniciar sesión", to: "/login" }}
      />
    );
  }

  const passwordError = submitted ? passwordLengthError(password) ?? undefined : undefined;
  const confirmError = submitted && confirm !== password ? "Las contraseñas no coinciden." : undefined;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setError(null);
    if (passwordLengthError(password) || confirm !== password) return;

    setSubmitting(true);
    try {
      await resetPassword(token, password);
      if (user) await logout();
      setDone(true);
    } catch (err) {
      if (apiErrorStatus(err) === 400) setLinkDead(true);
      else setError(apiErrorMessage(err, "No se pudo cambiar la contraseña. Intentá nuevamente en unos minutos."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={1.5} sx={{ mb: 5 }}>
        <Typography variant="pageTitle">Contraseña nueva</Typography>
        <Typography variant="body1" color="text.secondary">
          Elegí una contraseña de entre {MIN_PASSWORD} y {MAX_PASSWORD} caracteres.
        </Typography>
      </Stack>

      <Stack component="form" onSubmit={submit} spacing={2.5} noValidate>
        {error && <Alert severity="error">{error}</Alert>}
        <PasswordField
          label="Contraseña nueva"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={Boolean(passwordError)}
          helperText={passwordError}
          required
          fullWidth
          autoFocus
        />
        <PasswordField
          label="Repetí la contraseña"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={Boolean(confirmError)}
          helperText={confirmError}
          required
          fullWidth
        />
        <Button type="submit" variant="contained" size="large" fullWidth loading={submitting}>
          Guardar contraseña
        </Button>
      </Stack>
    </Container>
  );
}
