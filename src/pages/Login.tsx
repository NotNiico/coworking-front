import { useState, type FormEvent } from "react";
import {
  Alert,
  Button,
  Container,
  Divider,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  Navigate,
  Link as RouterLink,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import PasswordField from "../components/PasswordField";
import SocialSignIn from "../components/SocialSignIn";
import { useAuth } from "../context/auth";
import { apiErrorMessage } from "../utils/apiError";
import { safeReturnTo, withReturnTo } from "../utils/returnTo";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [params] = useSearchParams();
  const returnTo = safeReturnTo(params.get("volver"));

  const [email, setEmail] = useState(() => params.get("email") ?? "");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (user && !submitting) return <Navigate to={returnTo} replace state={state} />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate(returnTo, { replace: true, state });
    } catch (err) {
      setError(
        apiErrorMessage(err, "No se pudo iniciar sesión. Intentá nuevamente en unos minutos."),
      );
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={1.5} sx={{ mb: 5 }}>
        <Typography variant="pageTitle">Iniciar sesión</Typography>
        <Typography variant="body1" color="text.secondary">
          Iniciá sesión para reservar. Podés consultar espacios y precios sin
          registrarte.
        </Typography>
      </Stack>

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

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ textAlign: "center", pt: 1 }}
        >
          ¿No tenés cuenta?{" "}
          <Link
            component={RouterLink}
            to={withReturnTo("/registro", returnTo)}
            state={state}
            underline="hover"
          >
            Crear cuenta
          </Link>
        </Typography>
      </Stack>
    </Container>
  );
}
