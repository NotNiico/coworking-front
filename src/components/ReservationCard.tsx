import { Avatar, Button, Divider, Link, Paper, Stack, Typography } from "@mui/material";
import ImageRounded from "@mui/icons-material/ImageRounded";
import { Link as RouterLink } from "react-router-dom";
import type { CoworkingReservationDto, CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { formatClock, formatCountdown, formatLongDate, formatPesos } from "../utils/format";
import { isAwaitingPayment, isUpcoming, statusLabel } from "../utils/reservations";
import StatusLabel from "./StatusLabel";

interface ReservationCardProps {
  reservation: CoworkingReservationDto;
  space: CoworkingSpaceDto | undefined;
  now: number;
  onCancel: (reservation: CoworkingReservationDto) => void;
}

export default function ReservationCard({ reservation, space, now, onCancel }: ReservationCardProps) {
  const status = statusLabel(reservation, now);
  const awaiting = isAwaitingPayment(reservation, now);
  const cancellable = isUpcoming(reservation, now);
  const cover = space?.images.slice().sort((a, b) => a.sortOrder - b.sortOrder)[0];
  const detail = `/reservas/${reservation.id}`;

  return (
    <Paper variant="outlined" sx={{ borderRadius: 4 }}>
      <Stack direction="row" spacing={{ xs: 2, sm: 2.5 }} sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Avatar
          variant="rounded"
          src={cover?.thumbnailUrl}
          alt=""
          sx={{ width: { xs: 72, sm: 96 }, height: { xs: 72, sm: 96 }, borderRadius: 2, bgcolor: "divider", color: "text.secondary" }}
        >
          <ImageRounded />
        </Avatar>

        <Stack spacing={0.75} sx={{ flex: 1, minWidth: 0 }}>
          <Stack direction="row" spacing={1.5}>
            <StatusLabel label={status.label} color={status.color} />
            {reservation.payment?.status === "Refunded" && <StatusLabel label="Reembolsado" color="default" />}
          </Stack>
          {space ? (
            <Link
              component={RouterLink}
              to={`/spaces/${space.id}`}
              underline="hover"
              color="text.primary"
              sx={{ fontSize: 17, lineHeight: "24px", fontWeight: 700 }}
            >
              {reservation.targetName ?? space.name}
            </Link>
          ) : (
            <Typography sx={{ fontSize: 17, lineHeight: "24px", fontWeight: 700 }}>
              {reservation.targetName ?? "Espacio"}
            </Typography>
          )}
          {space && <Typography variant="metaText">{space.organizationName}</Typography>}
          <Typography variant="body2" sx={{ "&::first-letter": { textTransform: "uppercase" } }}>
            {formatLongDate(reservation.startTime)} · {formatClock(reservation.startTime)} a{" "}
            {formatClock(reservation.endTime)}
          </Typography>
        </Stack>

        {reservation.payment && (
          <Typography sx={{ fontSize: 17, lineHeight: "24px", fontWeight: 700, whiteSpace: "nowrap" }}>
            {formatPesos(reservation.payment.amount)}
          </Typography>
        )}
      </Stack>

      <Divider />
      <Stack
        direction="row"
        spacing={1.5}
        useFlexGap
        sx={{ px: { xs: 2, sm: 2.5 }, py: 1.5, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}
      >
        {awaiting ? (
          <Typography variant="body2" color="text.secondary">
            Tiempo restante para pagar:{" "}
            <Typography component="span" variant="body2" sx={{ fontWeight: 700, color: "text.primary", fontVariantNumeric: "tabular-nums" }}>
              {formatCountdown(new Date(reservation.holdUntil!).getTime() - now)}
            </Typography>
          </Typography>
        ) : (
          <Button component={RouterLink} to={detail} variant="inline" size="small">
            Ver detalle
          </Button>
        )}
        <Stack direction="row" spacing={1}>
          {cancellable && (
            <Button variant="text" size="small" color="error" onClick={() => onCancel(reservation)}>
              Cancelar reserva
            </Button>
          )}
          {awaiting && (
            <Button component={RouterLink} to={`${detail}/pago`} variant="contained" size="small">
              Completar pago
            </Button>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}
