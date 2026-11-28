import { useState, type FormEvent } from "react";
import { Alert, Button, Stack, TextField } from "@mui/material";
import { useAuth } from "../context/auth";
import type { UserDto } from "../services/authEndpoints";
import { cancelEmailChange, updateProfile } from "../services/userEndpoints";
import { apiErrorMessage, apiErrorStatus } from "../utils/apiError";
import { isEmail } from "../utils/validation";
import PasswordField from "./PasswordField";
import ProfileSection from "./ProfileSection";

const MIN_NAME = 2;
const MAX_NAME = 100;

export default function ProfileForm({ user }: { user: UserDto }) {
  const { refreshUser } = useAuth();
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [saved, setSaved] = useState(false);
  const [emailTaken, setEmailTaken] = useState(false);
  const [passwordRejected, setPasswordRejected] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const name = fullName.trim();
  const mail = email.trim();
  const emailChanged = mail.toLowerCase() !== user.email.toLowerCase();
  const nameError =
    name.length < MIN_NAME ? "Ingresá tu nombre." : name.length > MAX_NAME ? `Máximo ${MAX_NAME} caracteres.` : null;
  const emailError = !isEmail(mail) ? "Ingresá un email válido." : emailTaken ? "Ya hay una cuenta con este email." : null;
  const passwordError = passwordRejected ?? (emailChanged && !password ? "Ingresá tu contraseña actual." : null);
  const dirty = name !== user.fullName || emailChanged;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSaved(false);
    setError(null);
    if (nameError || !isEmail(mail) || (emailChanged && !password)) return;

    setSaving(true);
    try {
      await updateProfile(name, mail, emailChanged ? password : undefined);
      await refreshUser();
      setSubmitted(false);
      setSaved(!emailChanged);
      setEmail(user.email);
      setPassword("");
    } catch (err) {
      const status = apiErrorStatus(err);
      if (status === 409) setEmailTaken(true);
      else if (status === 400 && emailChanged) setPasswordRejected(apiErrorMessage(err, "La contraseña actual es incorrecta."));
      else setError(apiErrorMessage(err, "No se pudieron guardar los cambios. Intentá nuevamente en unos minutos."));
    } finally {
      setSaving(false);
    }
  };

  const cancelPending = async () => {
    setCancelling(true);
    setError(null);
    try {
      await cancelEmailChange();
      await refreshUser();
    } catch (err) {
      setError(apiErrorMessage(err, "No se pudo cancelar el cambio de email. Intentá nuevamente en unos minutos."));
    } finally {
      setCancelling(false);
    }
  };

  return (
    <ProfileSection title="Datos personales" description="El email es el que usás para iniciar sesión.">
      <Stack component="form" onSubmit={submit} spacing={2.5} noValidate>
        {saved && <Alert severity="success">Tus datos se actualizaron.</Alert>}
        {user.pendingEmail && (
          <Alert
            severity="info"
            action={
              <Button color="inherit" size="small" loading={cancelling} onClick={cancelPending}>
                Cancelar cambio
              </Button>
            }
          >
            Te enviamos un enlace a {user.pendingEmail} para confirmar el cambio. Hasta que lo abras, seguís
            ingresando con {user.email}.
          </Alert>
        )}
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="Nombre y apellido"
          autoComplete="name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            setSaved(false);
          }}
          error={submitted && Boolean(nameError)}
          helperText={submitted ? nameError : undefined}
          required
          fullWidth
          slotProps={{ htmlInput: { maxLength: MAX_NAME } }}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailTaken(false);
            setSaved(false);
          }}
          error={(submitted || emailTaken) && Boolean(emailError)}
          helperText={
            !user.hasPassword
              ? "Para cambiar el email, primero creá una contraseña en la sección de abajo."
              : submitted || emailTaken
                ? emailError
                : undefined
          }
          disabled={!user.hasPassword}
          required
          fullWidth
        />
        {emailChanged && (
          <PasswordField
            label="Contraseña actual"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordRejected(null);
            }}
            error={(submitted || Boolean(passwordRejected)) && Boolean(passwordError)}
            helperText={
              (submitted || passwordRejected) && passwordError
                ? passwordError
                : "Para cambiar el email, confirmá que sos vos. Te vamos a mandar un enlace a la dirección nueva."
            }
            required
            fullWidth
          />
        )}
        <Button type="submit" variant="contained" size="large" loading={saving} disabled={!dirty} sx={{ alignSelf: "flex-start" }}>
          Guardar cambios
        </Button>
      </Stack>
    </ProfileSection>
  );
}
