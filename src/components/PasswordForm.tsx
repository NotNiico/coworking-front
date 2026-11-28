import { useState, type FormEvent } from "react";
import { Alert, Button, Stack } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useAuth } from "../context/auth";
import { changePassword } from "../services/userEndpoints";
import { apiErrorMessage, apiErrorStatus } from "../utils/apiError";
import { MAX_PASSWORD, MIN_PASSWORD, passwordLengthError } from "../utils/validation";
import PasswordField from "./PasswordField";
import ProfileSection from "./ProfileSection";

export default function PasswordForm() {
  const { signIn, user } = useAuth();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [wrongCurrent, setWrongCurrent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentError = !current ? "Ingresá tu contraseña actual." : wrongCurrent ? "La contraseña actual es incorrecta." : null;
  const nextError = passwordLengthError(next) ?? (next === current ? "Debe ser distinta de la actual." : null);
  const confirmError = confirm !== next ? "Las contraseñas no coinciden." : null;

  const edit = (setter: (value: string) => void) => (e: { target: { value: string } }) => {
    setter(e.target.value);
    setSaved(false);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSaved(false);
    setError(null);
    if (!current || nextError || confirmError) return;

    setSaving(true);
    try {
      const session = await changePassword(current, next);
      await signIn(session.token, session.refreshToken);
      setCurrent("");
      setNext("");
      setConfirm("");
      setSubmitted(false);
      setSaved(true);
    } catch (err) {
      if (apiErrorStatus(err) === 400) setWrongCurrent(true);
      else setError(apiErrorMessage(err, "No se pudo cambiar la contraseña. Intentá nuevamente en unos minutos."));
    } finally {
      setSaving(false);
    }
  };

  if (user && !user.hasPassword) {
    return (
      <ProfileSection title="Contraseña" description="Tu cuenta ingresa con Google y todavía no tiene contraseña.">
        <Button
          component={RouterLink}
          to={`/olvide-mi-contrasena?email=${encodeURIComponent(user.email)}`}
          variant="outlined"
          size="large"
          sx={{ alignSelf: "flex-start" }}
        >
          Crear una contraseña
        </Button>
      </ProfileSection>
    );
  }

  return (
    <ProfileSection title="Contraseña" description={`Usá entre ${MIN_PASSWORD} y ${MAX_PASSWORD} caracteres.`}>
      <Stack component="form" onSubmit={submit} spacing={2.5} noValidate>
        {saved && (
          <Alert severity="success">
            Tu contraseña se actualizó. Por seguridad, se va a cerrar la sesión en tus otros
            dispositivos.
          </Alert>
        )}
        {error && <Alert severity="error">{error}</Alert>}
        <PasswordField
          label="Contraseña actual"
          autoComplete="current-password"
          value={current}
          onChange={(e) => {
            edit(setCurrent)(e);
            setWrongCurrent(false);
          }}
          error={(submitted || wrongCurrent) && Boolean(currentError)}
          helperText={submitted || wrongCurrent ? currentError : undefined}
          required
          fullWidth
        />
        <PasswordField
          label="Contraseña nueva"
          autoComplete="new-password"
          value={next}
          onChange={edit(setNext)}
          error={submitted && Boolean(nextError)}
          helperText={submitted ? nextError : undefined}
          required
          fullWidth
        />
        <PasswordField
          label="Repetí la contraseña nueva"
          autoComplete="new-password"
          value={confirm}
          onChange={edit(setConfirm)}
          error={submitted && Boolean(confirmError)}
          helperText={submitted ? confirmError : undefined}
          required
          fullWidth
        />
        <Button type="submit" variant="contained" size="large" loading={saving} sx={{ alignSelf: "flex-start" }}>
          Cambiar contraseña
        </Button>
      </Stack>
    </ProfileSection>
  );
}
