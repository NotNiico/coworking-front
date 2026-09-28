import { useState, type FormEvent } from "react";
import {
  Alert,
  Button,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import VisibilityOffRounded from "@mui/icons-material/VisibilityOffRounded";
import VisibilityRounded from "@mui/icons-material/VisibilityRounded";
import { isAxiosError } from "axios";
import SocialSignIn from "../components/SocialSignIn";
import {
  Navigate,
  Link as RouterLink,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useAuth } from "../context/auth";
import { safeReturnTo } from "../utils/returnTo";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const returnTo = safeReturnTo(params.get("volver"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (user && !submitting) return <Navigate to={returnTo} replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate(returnTo, { replace: true });
    } catch (err) {
      const message = isAxiosError(err)
        ? (err.response?.data as { message?: string } | undefined)?.message
        : undefined;
      setError(
        message ?? "No pudimos iniciar sesión. Probá de nuevo en un momento.",
      );
      setSubmitting(false);
    }
  };

  const withReturn = (path: string) =>
    returnTo === "/" ? path : `${path}?volver=${encodeURIComponent(returnTo)}`;

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={1.5} sx={{ mb: 5 }}>
        <Typography variant="pageTitle">Iniciar sesión</Typography>
        <Typography variant="body1" color="text.secondary">
          Iniciá sesión para reservar. Explorá espacios y precios sin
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
          autoFocus
        />
        <TextField
          label="Contraseña"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          fullWidth
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                    }
                    edge="end"
                  >
                    {showPassword ? (
                      <VisibilityOffRounded />
                    ) : (
                      <VisibilityRounded />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Link
          component={RouterLink}
          to="/olvide-mi-contrasena"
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
            to={withReturn("/registro")}
            underline="hover"
          >
            Crear cuenta
          </Link>
        </Typography>
      </Stack>
    </Container>
  );
}
