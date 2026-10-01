import { useState, type FormEvent } from "react";
import { Alert, Button, Stack, TextField } from "@mui/material";
import { useAuth } from "../context/auth";
import type { UserDto } from "../services/authEndpoints";
import { updateProfile } from "../services/userEndpoints";
import { apiErrorMessage, apiErrorStatus } from "../utils/apiError";
import { isEmail } from "../utils/validation";
import ProfileSection from "./ProfileSection";

const MIN_NAME = 2;
const MAX_NAME = 100;

export default function ProfileForm({ user }: { user: UserDto }) {
  const { refreshUser } = useAuth();
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [emailTaken, setEmailTaken] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const name = fullName.trim();
  const mail = email.trim();
  const nameError =
    name.length < MIN_NAME ? "Ingresá tu nombre." : name.length > MAX_NAME ? `Máximo ${MAX_NAME} caracteres.` : null;
  const emailError = !isEmail(mail) ? "Ingresá un email válido." : emailTaken ? "Ya hay una cuenta con este email." : null;
  const dirty = name !== user.fullName || mail.toLowerCase() !== user.email.toLowerCase();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSaved(false);
    setError(null);
    if (nameError || !isEmail(mail)) return;

    setSaving(true);
    try {
      await updateProfile(name, mail);
      await refreshUser();
      setSubmitted(false);
      setSaved(true);
    } catch (err) {
      if (apiErrorStatus(err) === 409) setEmailTaken(true);
      else setError(apiErrorMessage(err, "No se pudieron guardar los cambios. Intentá nuevamente en unos minutos."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <ProfileSection title="Datos personales" description="El email es el que usás para iniciar sesión.">
      <Stack component="form" onSubmit={submit} spacing={2.5} noValidate>
        {saved && <Alert severity="success">Tus datos se actualizaron.</Alert>}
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
          helperText={submitted || emailTaken ? emailError : undefined}
          required
          fullWidth
        />
        <Button type="submit" variant="contained" size="large" loading={saving} disabled={!dirty} sx={{ alignSelf: "flex-start" }}>
          Guardar cambios
        </Button>
      </Stack>
    </ProfileSection>
  );
}
