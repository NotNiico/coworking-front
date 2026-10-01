import { Container, Skeleton, Stack, Typography } from "@mui/material";
import { Navigate, useLocation } from "react-router-dom";
import PasswordForm from "../components/PasswordForm";
import ProfileForm from "../components/ProfileForm";
import { useAuth } from "../context/auth";
import { withReturnTo } from "../utils/returnTo";

function memberSince(iso: string): string {
  return new Date(iso).toLocaleDateString("es-AR", { month: "long", year: "numeric" });
}

export default function Profile() {
  const { user, isLoading } = useAuth();
  const { pathname } = useLocation();

  if (!isLoading && !user) return <Navigate to={withReturnTo("/login", pathname)} replace />;

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      <Stack spacing={1.5} sx={{ mb: 5 }}>
        <Typography variant="pageTitle" component="h1">
          Mi perfil
        </Typography>
        {user && (
          <Typography variant="body1" color="text.secondary">
            Cuenta creada en {memberSince(user.createdAt)}.
          </Typography>
        )}
      </Stack>

      {!user ? (
        <Stack spacing={3} aria-busy>
          <Skeleton variant="rounded" height={320} />
          <Skeleton variant="rounded" height={380} />
        </Stack>
      ) : (
        <Stack spacing={3}>
          <ProfileForm key={user.id} user={user} />
          <PasswordForm />
        </Stack>
      )}
    </Container>
  );
}
