import { useMemo, useState } from "react";
import { Button, Container, Skeleton, Stack, Tab, Tabs, Typography } from "@mui/material";
import { Navigate, Link as RouterLink, useLocation, useSearchParams } from "react-router-dom";
import CancelReservationDialog from "../components/CancelReservationDialog";
import ReservationCard from "../components/ReservationCard";
import { useAuth } from "../context/auth";
import { useMyReservations } from "../hooks/useMyReservations";
import { useNow } from "../hooks/useNow";
import { useSpaces } from "../hooks/useSpaces";
import type { CoworkingReservationDto } from "../services/coworkingEndpoints";
import { isUpcoming } from "../utils/reservations";
import { withReturnTo } from "../utils/returnTo";

type View = "proximas" | "anteriores";

const byStart = (a: CoworkingReservationDto, b: CoworkingReservationDto) =>
  new Date(a.startTime).getTime() - new Date(b.startTime).getTime();

export default function MyReservations() {
  const { user, isLoading } = useAuth();
  const { pathname, search } = useLocation();
  const [params, setParams] = useSearchParams();
  const view: View = params.get("vista") === "anteriores" ? "anteriores" : "proximas";
  const now = useNow(true);
  const { reservations, loading, error, reload } = useMyReservations(user !== null);
  const { spaces } = useSpaces();
  const [cancelTarget, setCancelTarget] = useState<CoworkingReservationDto | null>(null);

  const spaceById = useMemo(() => new Map(spaces.map((s) => [s.id, s])), [spaces]);

  if (!isLoading && !user) return <Navigate to={withReturnTo("/login", pathname + search)} replace />;

  const all = reservations ?? [];
  const upcoming = all.filter((r) => isUpcoming(r, now)).sort(byStart);
  const past = all.filter((r) => !isUpcoming(r, now)).sort((a, b) => byStart(b, a));
  const shown = view === "proximas" ? upcoming : past;

  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
      <Typography variant="pageTitle" component="h1">
        Mis reservas
      </Typography>

      <Tabs
        value={view}
        onChange={(_, next: View) => setParams(next === "anteriores" ? { vista: next } : {}, { replace: true })}
        sx={{ mt: 4, mb: 4, borderBottom: 1, borderColor: "divider" }}
      >
        <Tab value="proximas" label={reservations ? `Próximas (${upcoming.length})` : "Próximas"} />
        <Tab value="anteriores" label="Anteriores" />
      </Tabs>

      {(isLoading || loading) && (
        <Stack spacing={2} aria-busy>
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} variant="rounded" height={136} />
          ))}
        </Stack>
      )}

      {error && (
        <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
          <Typography variant="h4" component="p">
            No se pudieron cargar tus reservas.
          </Typography>
          <Button variant="outlined" onClick={reload}>
            Reintentar
          </Button>
        </Stack>
      )}

      {reservations && shown.length === 0 && (
        <Stack spacing={2.5} sx={{ alignItems: "flex-start", py: 2 }}>
          <Typography variant="body1" color="text.secondary">
            {view === "proximas" ? "No tenés reservas próximas." : "Todavía no tenés reservas anteriores."}
          </Typography>
          {view === "proximas" && (
            <Button component={RouterLink} to="/espacios" variant="contained">
              Ver espacios
            </Button>
          )}
        </Stack>
      )}

      {reservations && shown.length > 0 && (
        <Stack spacing={2}>
          {shown.map((r) => (
            <ReservationCard
              key={r.id}
              reservation={r}
              space={spaceById.get(r.targetId)}
              now={now}
              onCancel={setCancelTarget}
            />
          ))}
        </Stack>
      )}

      <CancelReservationDialog reservation={cancelTarget} onClose={() => setCancelTarget(null)} onCancelled={reload} />
    </Container>
  );
}
