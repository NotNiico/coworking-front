import { Avatar, Divider, Link, Paper, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useSpace } from "../hooks/useSpace";
import type { CoworkingReservationDto } from "../services/coworkingEndpoints";
import { formatClock, formatDuration, formatLongDate, formatPesos } from "../utils/format";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <Stack direction="row" spacing={2} sx={{ justifyContent: "space-between" }}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 500, textAlign: "right", "&::first-letter": { textTransform: "uppercase" } }}>
        {value}
      </Typography>
    </Stack>
  );
}

export default function ReservationSummary({ reservation }: { reservation: CoworkingReservationDto }) {
  const { space } = useSpace(reservation.targetId);
  const cover = space?.images.slice().sort((a, b) => a.sortOrder - b.sortOrder)[0];
  const minutes = (new Date(reservation.endTime).getTime() - new Date(reservation.startTime).getTime()) / 60000;

  return (
    <Paper variant="outlined" sx={{ borderRadius: 4 }}>
      <Stack direction="row" spacing={2} sx={{ p: 2.5, alignItems: "center" }}>
        {cover && (
          <Avatar variant="rounded" src={cover.thumbnailUrl} alt="" sx={{ width: 64, height: 64, borderRadius: 2 }} />
        )}
        <Stack spacing={0.25}>
          {space && <Typography variant="metaText">{space.organizationName}</Typography>}
          <Link
            component={RouterLink}
            to={`/spaces/${reservation.targetId}`}
            underline="hover"
            color="text.primary"
            sx={{ fontSize: 17, lineHeight: "24px", fontWeight: 700 }}
          >
            {reservation.targetName ?? space?.name ?? "Espacio"}
          </Link>
        </Stack>
      </Stack>

      <Divider />

      <Stack spacing={1.5} sx={{ p: 2.5 }}>
        <Row label="Día" value={formatLongDate(reservation.startTime)} />
        <Row label="Horario" value={`${formatClock(reservation.startTime)} a ${formatClock(reservation.endTime)}`} />
        <Row label="Duración" value={formatDuration(minutes)} />
      </Stack>

      {reservation.payment && (
        <>
          <Divider />
          <Stack direction="row" sx={{ p: 2.5, justifyContent: "space-between", alignItems: "baseline" }}>
            <Typography variant="body1">Total</Typography>
            <Typography sx={{ fontSize: 22, lineHeight: "28px", fontWeight: 700 }}>
              {formatPesos(reservation.payment.amount)}
            </Typography>
          </Stack>
        </>
      )}
    </Paper>
  );
}
