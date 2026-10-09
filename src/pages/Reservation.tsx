import { useState, type ReactNode } from "react";
import {
  Alert,
  Button,
  Container,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import HourglassTopRounded from "@mui/icons-material/HourglassTopRounded";
import ScheduleRounded from "@mui/icons-material/ScheduleRounded";
import EventBusyRounded from "@mui/icons-material/EventBusyRounded";
import {
  Navigate,
  Link as RouterLink,
  useLocation,
  useParams,
} from "react-router-dom";
import ReservationSummary from "../components/ReservationSummary";
import { useAuth } from "../context/auth";
import { useNow } from "../hooks/useNow";
import { useReservation } from "../hooks/useReservation";
import CancelReservationDialog from "../components/CancelReservationDialog";
import { isAwaitingPayment, isUpcoming } from "../utils/reservations";
import {
  devConfirmReservation,
  type CoworkingReservationDto,
} from "../services/coworkingEndpoints";
import { apiErrorMessage } from "../utils/apiError";
import { formatClock, formatCountdown } from "../utils/format";
import { withReturnTo } from "../utils/returnTo";

type Tone = "success" | "waiting" | "ended";

interface StatusCopy {
  tone: Tone;
  title: string;
  text: string;
}

const TONE_ICON: Record<Tone, ReactNode> = {
  success: <CheckCircleRounded sx={{ fontSize: 40, color: "success.main" }} />,
  waiting: (
    <HourglassTopRounded sx={{ fontSize: 40, color: "secondary.main" }} />
  ),
  ended: <EventBusyRounded sx={{ fontSize: 40, color: "text.secondary" }} />,
};

const UNANSWERED: StatusCopy = {
  tone: "ended",
  title: "Solicitud sin respuesta",
  text: "La empresa no respondió la solicitud antes del horario de la reserva.",
};

function statusCopy(
  reservation: CoworkingReservationDto,
  awaiting: boolean,
  approvalLapsed: boolean,
): StatusCopy {
  switch (reservation.status) {
    case "PendingPayment":
      return awaiting
        ? {
            tone: "waiting",
            title: "Esperando pago",
            text: `El horario queda reservado hasta las ${formatClock(reservation.holdUntil!)}. Si el pago no se completa antes, la reserva vence y el horario vuelve a estar disponible.`,
          }
        : {
            tone: "ended",
            title: "El plazo de pago venció",
            text: "La reserva no se completó y el horario volvió a estar disponible. Podés elegir un nuevo horario para reservar.",
          };
    case "Pending":
      if (approvalLapsed) return UNANSWERED;
      return {
        tone: "waiting",
        title: "Pago recibido",
        text: "Tu reserva está pendiente de aprobación por parte de la empresa. El resultado va a aparecer en esta página.",
      };
    case "Confirmed":
      return {
        tone: "success",
        title: "Reserva confirmada",
        text: "Tu reserva está confirmada para el día y horario indicados.",
      };
    case "Rejected":
      return {
        tone: "ended",
        title: "Reserva rechazada",
        text: "La empresa no aprobó esta reserva.",
      };
    case "Cancelled":
      return {
        tone: "ended",
        title: "Reserva cancelada",
        text: "Esta reserva fue cancelada y el horario volvió a estar disponible.",
      };
    case "Expired":
      if (reservation.payment?.status === "Approved") return UNANSWERED;
      return {
        tone: "ended",
        title: "Reserva vencida",
        text: "El pago no se completó dentro del plazo y el horario volvió a estar disponible.",
      };
  }
}

function Countdown({ holdUntil, now }: { holdUntil: string; now: number }) {
  return (
    <Paper
      variant="outlined"
      sx={{ borderRadius: 4, p: 2.5, bgcolor: "background.default" }}
    >
      <Stack
        direction="row"
        spacing={1.5}
        sx={{ alignItems: "center", justifyContent: "space-between" }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", color: "text.secondary" }}
        >
          <ScheduleRounded sx={{ fontSize: 20 }} />
          <Typography variant="body2" sx={{ color: "inherit" }}>
            Tiempo restante para pagar
          </Typography>
        </Stack>
        <Typography
          aria-live="off"
          sx={{
            fontSize: 28,
            lineHeight: "34px",
            fontWeight: 700,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {formatCountdown(new Date(holdUntil).getTime() - now)}
        </Typography>
      </Stack>
    </Paper>
  );
}

function PaymentAction({
  reservation,
  onConfirmed,
}: {
  reservation: CoworkingReservationDto;
  onConfirmed: (r: CoworkingReservationDto) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!import.meta.env.DEV) {
    return (
      <Alert severity="info">El pago online todavía no está disponible.</Alert>
    );
  }

  const confirm = async () => {
    setConfirming(true);
    setError(null);
    try {
      onConfirmed(await devConfirmReservation(reservation.id));
    } catch (err) {
      setError(apiErrorMessage(err, "No se pudo simular el pago."));
    } finally {
      setConfirming(false);
    }
  };

  return (
    <Stack spacing={1}>
      {error && <Alert severity="error">{error}</Alert>}
      <Button
        variant="contained"
        size="large"
        fullWidth
        loading={confirming}
        onClick={confirm}
      >
        Simular pago aprobado
      </Button>
      <Typography variant="metaText" sx={{ textAlign: "center" }}>
        Solo en desarrollo. Acá va a ir el pago.
      </Typography>
    </Stack>
  );
}

function Message({ title, text }: { title: string; text: string }) {
  return (
    <Stack spacing={2.5} sx={{ alignItems: "flex-start" }}>
      <Typography variant="pageTitle">{title}</Typography>
      <Typography variant="body1" color="text.secondary">
        {text}
      </Typography>
      <Button
        component={RouterLink}
        to="/#espacios"
        variant="contained"
        size="large"
      >
        Ver espacios
      </Button>
    </Stack>
  );
}

export default function Reservation() {
  const { id } = useParams();
  const { pathname } = useLocation();
  const { user, isLoading } = useAuth();
  const now = useNow(true);
  const { reservation, loading, error, retry, replace } = useReservation(
    Number(id),
    user !== null,
    now,
  );
  const awaiting = reservation !== null && isAwaitingPayment(reservation, now);

  if (!isLoading && !user)
    return <Navigate to={withReturnTo("/login", pathname)} replace />;

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
      {(isLoading || loading) && (
        <Stack spacing={2} aria-busy>
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton width={320} height={56} />
          <Skeleton height={24} />
          <Skeleton variant="rounded" height={260} sx={{ mt: 3 }} />
        </Stack>
      )}

      {error === "not-found" && (
        <Message
          title="Reserva no encontrada"
          text="Es posible que el enlace sea incorrecto o que la reserva pertenezca a otra cuenta."
        />
      )}

      {error === "failed" && (
        <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
          <Typography variant="h4" component="p">
            No se pudo cargar la reserva.
          </Typography>
          <Button variant="outlined" onClick={retry}>
            Reintentar
          </Button>
        </Stack>
      )}

      {reservation && (
        <ReservationView
          reservation={reservation}
          awaiting={awaiting}
          now={now}
          onChange={replace}
          onCancelled={retry}
        />
      )}
    </Container>
  );
}

function ReservationView({
  reservation,
  awaiting,
  now,
  onChange,
  onCancelled,
}: {
  reservation: CoworkingReservationDto;
  awaiting: boolean;
  now: number;
  onChange: (r: CoworkingReservationDto) => void;
  onCancelled: () => void;
}) {
  const [cancelOpen, setCancelOpen] = useState(false);
  const approvalLapsed =
    reservation.status === "Pending" && new Date(reservation.startTime).getTime() <= now;
  const copy = statusCopy(reservation, awaiting, approvalLapsed);
  const lapsed =
    (reservation.status === "PendingPayment" && !awaiting) ||
    approvalLapsed ||
    reservation.status === "Expired";
  const cancellable = isUpcoming(reservation, now);

  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        {TONE_ICON[copy.tone]}
        <Typography variant="pageTitle" component="h1">
          {copy.title}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {copy.text}
        </Typography>
        {reservation.status === "Rejected" && reservation.approvalComments && (
          <Typography variant="body1" sx={{ fontStyle: "italic" }}>
            “{reservation.approvalComments}”
          </Typography>
        )}
      </Stack>

      {awaiting && <Countdown holdUntil={reservation.holdUntil!} now={now} />}

      <ReservationSummary reservation={reservation} />

      {awaiting && (
        <PaymentAction reservation={reservation} onConfirmed={onChange} />
      )}

      {lapsed && (
        <Button
          component={RouterLink}
          to={`/spaces/${reservation.targetId}`}
          variant="contained"
          size="large"
          fullWidth
        >
          Elegir otro horario
        </Button>
      )}

      {!awaiting && !lapsed && (
        <Button
          component={RouterLink}
          to="/mis-reservas"
          variant="outlined"
          size="large"
          fullWidth
        >
          Ver mis reservas
        </Button>
      )}

      {cancellable && (
        <Button
          variant="text"
          color="error"
          onClick={() => setCancelOpen(true)}
          sx={{ alignSelf: "center" }}
        >
          Cancelar reserva
        </Button>
      )}

      <CancelReservationDialog
        reservationId={cancelOpen ? reservation.id : null}
        onClose={() => setCancelOpen(false)}
        onCancelled={onCancelled}
      />
    </Stack>
  );
}
