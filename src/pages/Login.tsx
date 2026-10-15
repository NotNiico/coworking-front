import { Container, Stack, Typography } from "@mui/material";
import { Navigate, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import AuthSwitch from "../components/AuthSwitch";
import LoginForm from "../components/LoginForm";
import { useAuth } from "../context/auth";
import { safeReturnTo, withReturnTo } from "../utils/returnTo";

export default function Login() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [params] = useSearchParams();
  const returnTo = safeReturnTo(params.get("volver"));

  if (user) return <Navigate to={returnTo} replace state={state} />;

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={1.5} sx={{ mb: 5 }}>
        <Typography variant="pageTitle">Iniciar sesión</Typography>
        <Typography variant="body1" color="text.secondary">
          Iniciá sesión para reservar. Podés consultar espacios y precios sin
          registrarte.
        </Typography>
      </Stack>

      <LoginForm
        initialEmail={params.get("email") ?? ""}
        onSignedIn={() => navigate(returnTo, { replace: true, state })}
        footer={
          <AuthSwitch
            prompt="¿No tenés cuenta?"
            label="Crear cuenta"
            to={withReturnTo("/registro", returnTo)}
            state={state}
          />
        }
      />
    </Container>
  );
}
