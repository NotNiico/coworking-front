import { useState, type FormEvent } from "react";
import { Alert, Button, Container, Link, Stack, TextField, Typography } from "@mui/material";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import { forgotPassword } from "../services/authEndpoints";
import { apiErrorMessage } from "../utils/apiError";
import { isEmail } from "../utils/validation";

export default function ForgotPassword() {
  const [params] = useSearchParams();
  const [email, setEmail] = useState(() => params.get("email") ?? "");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const invalid = submitted && !isEmail(email);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setError(null);
    if (!isEmail(email)) return;

    setSubmitting(true);
    try {
      await forgotPassword(email.trim());
      setSent(true);
    } catch (err) {
      setError(apiErrorMessage(err, "No se pudo enviar el enlace. Intentá nuevamente en unos minutos."));
    } finally {
      setSubmitting(false);
    }
  };

  const backToLogin = (
    <Link component={RouterLink} to={`/login?email=${encodeURIComponent(email.trim())}`} underline="hover">
      Volver a iniciar sesión
    </Link>
  );

  if (sent) {
    return (
      <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
        <Stack spacing={2.5} sx={{ alignItems: "flex-start" }}>
          <Typography variant="pageTitle">Revisá tu email</Typography>
          <Typography variant="body1" color="text.secondary">
            Si existe una cuenta asociada a <strong>{email.trim()}</strong>, te enviamos un enlace para
            crear una nueva contraseña. El enlace vence en 1 hora. Si no lo encontrás, revisá la
            carpeta de spam.
          </Typography>
          <Button variant="outlined" onClick={() => setSent(false)}>
            Usar otro email
          </Button>
          {backToLogin}
        </Stack>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={1.5} sx={{ mb: 5 }}>
        <Typography variant="pageTitle">¿Olvidaste tu contraseña?</Typography>
        <Typography variant="body1" color="text.secondary">
          Ingresá el email de tu cuenta y te enviaremos un enlace para crear una nueva contraseña.
        </Typography>
      </Stack>

      <Stack component="form" onSubmit={submit} spacing={2.5} noValidate>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={invalid}
          helperText={invalid ? "Ingresá un email válido." : undefined}
          required
          fullWidth
          autoFocus
        />
        <Button type="submit" variant="contained" size="large" fullWidth loading={submitting}>
          Enviar enlace
        </Button>
        <Typography variant="body2" sx={{ textAlign: "center", pt: 1 }}>
          {backToLogin}
        </Typography>
      </Stack>
    </Container>
  );
}
