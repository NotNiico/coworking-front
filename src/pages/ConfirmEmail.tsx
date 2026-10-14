import { useEffect, useState } from "react";
import { Button, CircularProgress, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/auth";
import { confirmEmail } from "../services/authEndpoints";
import { apiErrorMessage } from "../utils/apiError";

type Result = { ok: true; email: string } | { ok: false; message: string };

const confirmations = new Map<string, Promise<Result>>();

function confirmOnce(token: string): Promise<Result> {
  let pending = confirmations.get(token);
  if (!pending) {
    pending = confirmEmail(token).then(
      (r): Result => ({ ok: true, email: r.email }),
      (err): Result => ({
        ok: false,
        message: apiErrorMessage(err, "No se pudo confirmar el email. Intentá nuevamente en unos minutos."),
      }),
    );
    confirmations.set(token, pending);
  }
  return pending;
}

export default function ConfirmEmail() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const { user, refreshUser } = useAuth();
  const signedIn = user !== null;
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!token) return;
    let ignore = false;

    const run = async () => {
      const outcome = await confirmOnce(token);
      if (ignore) return;
      if (outcome.ok && signedIn) await refreshUser().catch(() => undefined);
      if (!ignore) setResult(outcome);
    };

    run();
    return () => {
      ignore = true;
    };
  }, [token, signedIn, refreshUser]);

  const action = signedIn ? { label: "Ir a mi perfil", to: "/perfil" } : { label: "Iniciar sesión", to: "/login" };

  if (token && !result) {
    return (
      <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <CircularProgress size={24} />
          <Typography variant="body1" color="text.secondary">
            Confirmando tu email...
          </Typography>
        </Stack>
      </Container>
    );
  }

  const title = result?.ok ? "Email confirmado" : "No se pudo confirmar el email";
  const text = !result
    ? "El enlace no es válido. Pedí el cambio de nuevo desde tu perfil."
    : result.ok
      ? `Desde ahora iniciás sesión con ${result.email}.`
      : result.message;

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
