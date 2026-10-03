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
import { registerExternal } from "../services/authEndpoints";
import { apiErrorMessage, apiErrorStatus } from "../utils/apiError";
import { safeReturnTo, withReturnTo } from "../utils/returnTo";
import { isEmail, MAX_PASSWORD, MIN_PASSWORD, passwordLengthError } from "../utils/validation";

const MAX_NAME = 100;

interface Fields {
  fullName: string;
  email: string;
  password: string;
  confirm: string;
}

type FieldErrors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): FieldErrors {
  const errors: FieldErrors = {};
  if (!f.fullName.trim()) errors.fullName = "Ingresá tu nombre.";
  else if (f.fullName.trim().length > MAX_NAME)
    errors.fullName = `Máximo ${MAX_NAME} caracteres.`;
  if (!isEmail(f.email))
    errors.email = "Ingresá un email válido.";
  const passwordError = passwordLengthError(f.password);
  if (passwordError) errors.password = passwordError;
  if (f.confirm !== f.password)
    errors.confirm = "Las contraseñas no coinciden.";
  return errors;
}

export default function Register() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [params] = useSearchParams();
  const returnTo = safeReturnTo(params.get("volver"));

  const [fields, setFields] = useState<Fields>({
    fullName: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailTaken, setEmailTaken] = useState(false);

  if (user && !submitting) return <Navigate to={returnTo} replace state={state} />;

  const errors = submitted ? validate(fields) : {};

  const set = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((prev) => ({ ...prev, [key]: e.target.value }));
    if (key === "email") setEmailTaken(false);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setError(null);
    setEmailTaken(false);
    if (Object.keys(validate(fields)).length > 0) return;

    setSubmitting(true);
    try {
      const auth = await registerExternal(
        fields.fullName.trim(),
        fields.email.trim(),
        fields.password,
      );
      await signIn(auth.token, auth.refreshToken);
      navigate(returnTo, { replace: true, state });
    } catch (err) {
      if (apiErrorStatus(err) === 409) setEmailTaken(true);
      else
        setError(
          apiErrorMessage(
            err,
            "No se pudo crear la cuenta. Intentá nuevamente en unos minutos.",
          ),
        );
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={1.5} sx={{ mb: 5 }}>
        <Typography variant="pageTitle">Crear cuenta</Typography>
        <Typography variant="body1" color="text.secondary">
          Creá tu cuenta para reservar espacios y gestionar tus reservas.
        </Typography>
      </Stack>

      <SocialSignIn />

      <Divider sx={{ my: 4, color: "text.secondary", fontSize: 14 }}>O</Divider>

      <Stack component="form" onSubmit={submit} spacing={2.5} noValidate>
        {error && <Alert severity="error">{error}</Alert>}
        {emailTaken && (
          <Alert
            severity="info"
            action={
              <Button
                component={RouterLink}
                to={withReturnTo("/login", returnTo, {
                  email: fields.email.trim(),
                })}
                state={state}
                size="small"
                variant="text"
              >
                Iniciar sesión
              </Button>
            }
          >
            Ya hay una cuenta con este email.
          </Alert>
        )}

        <TextField
          label="Nombre y apellido"
          autoComplete="name"
          value={fields.fullName}
          onChange={set("fullName")}
          error={Boolean(errors.fullName)}
          helperText={errors.fullName}
          required
          fullWidth
          autoFocus
          slotProps={{ htmlInput: { maxLength: MAX_NAME } }}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={fields.email}
          onChange={set("email")}
          error={Boolean(errors.email) || emailTaken}
          helperText={errors.email}
          required
          fullWidth
        />
        <PasswordField
          label="Contraseña"
          autoComplete="new-password"
          value={fields.password}
          onChange={set("password")}
          error={Boolean(errors.password)}
          helperText={errors.password ?? `Entre ${MIN_PASSWORD} y ${MAX_PASSWORD} caracteres.`}
          required
          fullWidth
        />
        <PasswordField
          label="Repetí la contraseña"
          autoComplete="new-password"
          value={fields.confirm}
          onChange={set("confirm")}
          error={Boolean(errors.confirm)}
          helperText={errors.confirm}
          required
          fullWidth
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          loading={submitting}
        >
          Crear cuenta
        </Button>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ textAlign: "center", pt: 1 }}
        >
          ¿Ya tenés cuenta?{" "}
          <Link
            component={RouterLink}
            to={withReturnTo("/login", returnTo)}
            state={state}
            underline="hover"
          >
            Iniciar sesión
          </Link>
        </Typography>
      </Stack>
    </Container>
  );
}
