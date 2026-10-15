import { useState, type FormEvent, type ReactNode } from "react";
import { Alert, Button, Divider, Link, Stack, TextField } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useAuth } from "../context/auth";
import { apiErrorMessage } from "../utils/apiError";
import PasswordField from "./PasswordField";
import SocialSignIn from "./SocialSignIn";

interface LoginFormProps {
  initialEmail?: string;
  onSignedIn: () => void;
  footer: ReactNode;
}

export default function LoginForm({ initialEmail = "", onSignedIn, footer }: LoginFormProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      onSignedIn();
    } catch (err) {
      setError(apiErrorMessage(err, "No se pudo iniciar sesión. Intentá nuevamente en unos minutos."));
      setSubmitting(false);
    }
  };

  return (
    <>
      <SocialSignIn />

      <Divider sx={{ my: 4, color: "text.secondary", fontSize: 14 }}>O</Divider>

      <Stack component="form" onSubmit={submit} spacing={2.5} noValidate>
        {error && <Alert severity="error">{error}</Alert>}

        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          fullWidth
          autoFocus={!email}
        />
        <PasswordField
          label="Contraseña"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          fullWidth
          autoFocus={Boolean(email)}
        />

        <Link
          component={RouterLink}
          to={email.trim() ? `/olvide-mi-contrasena?email=${encodeURIComponent(email.trim())}` : "/olvide-mi-contrasena"}
          underline="hover"
          sx={{ alignSelf: "flex-start", fontSize: 14 }}
        >
          ¿Olvidaste tu contraseña?
        </Link>

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          loading={submitting}
          disabled={!email.trim() || !password}
        >
          Ingresar
        </Button>

        {footer}
      </Stack>
    </>
  );
}
