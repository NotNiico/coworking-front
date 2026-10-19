import { useState, type ReactNode } from "react";
import {
  Button,
  Container,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import HourglassTopRounded from "@mui/icons-material/HourglassTopRounded";
import EventBusyRounded from "@mui/icons-material/EventBusyRounded";
import {
  Navigate,
  Link as RouterLink,
  useLocation,
  useParams,
} from "react-router-dom";
import HoldCountdown from "../components/HoldCountdown";
import ReservationSummary from "../components/ReservationSummary";
import { useAuth } from "../context/auth";
import { useNow } from "../hooks/useNow";
import { useReservation } from "../hooks/useReservation";
import CancelReservationDialog from "../components/CancelReservationDialog";
import { isAwaitingPayment, isUpcoming } from "../utils/reservations";
import type { CoworkingReservationDto } from "../services/coworkingEndpoints";
import { BRAND_LABEL } from "../utils/card";
import { formatClock, formatShortDate } from "../utils/format";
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

const REFUNDED_TEXT = "Te devolvimos el importe total.";

const isRefunded = (reservation: CoworkingReservationDto) =>
  reservation.payment?.status === "Refunded";

function unanswered(reservation: CoworkingReservationDto): StatusCopy {
  return {
    tone: "ended",
    title: "Solicitud sin respuesta",
    text: `La empresa no respondió la solicitud antes del horario de la reserva.${isRefunded(reservation) ? ` ${REFUNDED_TEXT}` : ""}`,
  };
}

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
      if (approvalLapsed) return unanswered(reservation);
      return {
        tone: "waiting",
        title: "Pago recibido",
        text: "Tu reserva está pendiente de aprobación por parte de la empresa. Te avisamos por email cuando responda. Si no la aprueba, te devolvemos el importe total.",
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
        text: `La empresa no aprobó esta reserva.${isRefunded(reservation) ? ` ${REFUNDED_TEXT}` : ""}`,
      };
    case "Cancelled":
      return {
        tone: "ended",
        title: "Reserva cancelada",
        text: `Esta reserva fue cancelada y el horario volvió a estar disponible.${
          isRefunded(reservation)
            ? ` ${REFUNDED_TEXT}`
            : reservation.payment?.status === "Approved"
              ? " Se canceló con menos de 24 horas de anticipación, por lo que el pago no se devuelve."
              : ""
        }`,
      };
    case "Expired":
      if (reservation.payment?.status === "Approved" || isRefunded(reservation)) return unanswered(reservation);
      return {
        tone: "ended",
        title: "Reserva vencida",
        text: "El pago no se completó dentro del plazo y el horario volvió a estar disponible.",
      };
  }
}

function PaymentNote({ reservation }: { reservation: CoworkingReservationDto }) {
  const payment = reservation.payment;
  if (!payment || (payment.status !== "Approved" && payment.status !== "Refunded")) return null;

  const card =
    payment.cardBrand && payment.cardLast4
      ? `Pagado con ${BRAND_LABEL[payment.cardBrand]} terminada en ${payment.cardLast4}`
      : "Pagado";

  return (
    <Stack spacing={0.5}>
      <Typography variant="body2">
        {card}
        {payment.providerPaymentId ? ` · Nº de operación ${payment.providerPaymentId}` : ""}
      </Typography>
      {payment.status === "Refunded" && payment.refundedAt && (
        <Typography variant="body2" color="text.secondary">
          Reembolsado el {formatShortDate(payment.refundedAt)}
        </Typography>
      )}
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
        to="/espacios"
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
  const { reservation, loading, error, retry } = useReservation(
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
  onCancelled,
}: {
  reservation: CoworkingReservationDto;
  awaiting: boolean;
  now: number;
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

      {awaiting && <HoldCountdown holdUntil={reservation.holdUntil!} now={now} />}

      <ReservationSummary reservation={reservation} />

      <PaymentNote reservation={reservation} />

      {awaiting && (
        <Button
          component={RouterLink}
          to={`/reservas/${reservation.id}/pago`}
          variant="contained"
          size="large"
          fullWidth
        >
          Pagar ahora
        </Button>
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
        reservation={cancelOpen ? reservation : null}
        onClose={() => setCancelOpen(false)}
        onCancelled={onCancelled}
      />
    </Stack>
  );
}
