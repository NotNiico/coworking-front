import { Container, Stack, Typography } from "@mui/material";
import { Navigate, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import AuthSwitch from "../components/AuthSwitch";
import RegisterForm from "../components/RegisterForm";
import { useAuth } from "../context/auth";
import { safeReturnTo, withReturnTo } from "../utils/returnTo";

export default function Register() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [params] = useSearchParams();
  const returnTo = safeReturnTo(params.get("volver"));

  if (user) return <Navigate to={returnTo} replace state={state} />;

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={1.5} sx={{ mb: 5 }}>
        <Typography variant="pageTitle">Crear cuenta</Typography>
        <Typography variant="body1" color="text.secondary">
          Creá tu cuenta para reservar espacios y gestionar tus reservas.
        </Typography>
      </Stack>

      <RegisterForm
        onRegistered={() => navigate(returnTo, { replace: true, state })}
        onSignInInstead={(email) => navigate(withReturnTo("/login", returnTo, { email }), { state })}
        footer={
          <AuthSwitch
            prompt="¿Ya tenés cuenta?"
            label="Iniciar sesión"
            to={withReturnTo("/login", returnTo)}
            state={state}
          />
        }
      />
    </Container>
  );
}
