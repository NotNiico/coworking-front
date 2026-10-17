import { useState } from "react";
import {
  Alert,
  Button,
  Collapse,
  Container,
  Grid,
  Paper,
  Skeleton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";
import LockOutlined from "@mui/icons-material/LockOutlined";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import CardForm from "../components/CardForm";
import HoldCountdown from "../components/HoldCountdown";
import ReservationSummary from "../components/ReservationSummary";
import TestCards from "../components/TestCards";
import { useAuth } from "../context/auth";
import { useNow } from "../hooks/useNow";
import { useReservation } from "../hooks/useReservation";
import { payReservation, type CardPayload, type CoworkingReservationDto } from "../services/coworkingEndpoints";
import { apiErrorMessage, apiErrorStatus } from "../utils/apiError";
import { formatPesos } from "../utils/format";
import { isAwaitingPayment } from "../utils/reservations";
import { withReturnTo } from "../utils/returnTo";

export default function Checkout() {
  const { id } = useParams();
  const { pathname } = useLocation();
  const { user, isLoading } = useAuth();
  const now = useNow(true);
  const reservationId = Number(id);
  const { reservation, loading, error, retry } = useReservation(reservationId, user !== null, now);

  if (!isLoading && !user) return <Navigate to={withReturnTo("/login", pathname)} replace />;
  if (error) return <Navigate to={`/reservas/${id}`} replace />;
  if (reservation && !isAwaitingPayment(reservation, now)) return <Navigate to={`/reservas/${reservation.id}`} replace />;

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 } }}>
      <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography variant="pageTitle" component="h1">
          Pagar la reserva
        </Typography>
        <Typography variant="body1" color="text.secondary">
          El horario queda reservado mientras completás el pago.
        </Typography>
      </Stack>

      <Alert severity="info" icon={<LockOutlined fontSize="inherit" />} sx={{ mb: 4 }}>
        Pago de prueba: no se realiza ningún cargo. Podés usar cualquier número de tarjeta válido.
      </Alert>

      {(isLoading || loading) && (
        <Grid container spacing={4} aria-busy>
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={2}>
              <Skeleton variant="rounded" height={84} />
              <Skeleton variant="rounded" height={260} />
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Skeleton variant="rounded" height={420} />
          </Grid>
        </Grid>
      )}

      {reservation && <CheckoutView reservation={reservation} now={now} onPaymentFailed={retry} />}
    </Container>
  );
}

function CheckoutView({
  reservation,
  now,
  onPaymentFailed,
}: {
  reservation: CoworkingReservationDto;
  now: number;
  onPaymentFailed: () => void;
}) {
  const navigate = useNavigate();
  const theme = useTheme();
  const wide = useMediaQuery(theme.breakpoints.up("md"));
  const [detailOpen, setDetailOpen] = useState(false);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const amount = reservation.payment?.amount ?? 0;

  const pay = async (card: CardPayload) => {
    setPaying(true);
    setPayError(null);
    try {
      await payReservation(reservation.id, card);
      navigate(`/reservas/${reservation.id}`, { replace: true });
    } catch (err) {
      setPayError(apiErrorMessage(err, "No se pudo procesar el pago. Intentá nuevamente en unos minutos."));
      if (apiErrorStatus(err) === 400) onPaymentFailed();
      setPaying(false);
    }
  };

  return (
    <Stack spacing={5}>
      <Grid container spacing={{ xs: 3, md: 4 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Stack spacing={2}>
            <HoldCountdown holdUntil={reservation.holdUntil!} now={now} />
            {!wide && (
              <Button
                variant="inline"
                onClick={() => setDetailOpen((v) => !v)}
                endIcon={
                  <ExpandMoreRounded
                    sx={{ transform: detailOpen ? "rotate(180deg)" : "none", transition: "transform 150ms ease" }}
                  />
                }
                aria-expanded={detailOpen}
              >
                {detailOpen ? "Ocultar el detalle" : `Ver el detalle · ${formatPesos(amount)}`}
              </Button>
            )}
            <Collapse in={wide || detailOpen} unmountOnExit={false}>
              <ReservationSummary reservation={reservation} />
            </Collapse>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Paper variant="outlined" sx={{ borderRadius: 4, p: { xs: 2.5, md: 3 } }}>
            <Stack spacing={3}>
              <Typography variant="h3" component="h2">
                Datos de la tarjeta
              </Typography>
              <CardForm amount={amount} submitting={paying} error={payError} onSubmit={pay} />
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      {import.meta.env.DEV && <TestCards />}
    </Stack>
  );
}
