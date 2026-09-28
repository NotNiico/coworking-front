import type { ReactNode } from "react";
import {
  Button,
  MenuItem,
  Paper,
  Select,
  Skeleton,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { useBookingSelection } from "../hooks/useBookingSelection";
import { formatDuration, priceLines } from "../utils/format";
import { dayLabel, formatMinutes } from "../utils/schedule";

function Step({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack spacing={1.25}>
      <Typography variant="h6" component="h3">
        {label}
      </Typography>
      {children}
    </Stack>
  );
}

export default function BookingPanel({ space }: { space: CoworkingSpaceDto }) {
  const booking = useBookingSelection(space);
  const price = priceLines(space);
  const selectedDay = booking.days.find((d) => d.iso === booking.date);

  return (
    <Paper
      component="aside"
      aria-label="Reservar"
      sx={{ position: { md: "sticky" }, top: { md: 88 }, p: { xs: 2.5, md: 3 }, border: 1, borderColor: "divider", borderRadius: 4 }}
    >
      <Stack spacing={3}>
        <Stack spacing={0.5}>
          <Typography sx={{ fontSize: 22, lineHeight: "28px", fontWeight: 700 }}>{price.main}</Typography>
          {price.secondary && <Typography variant="body2" color="text.secondary">{price.secondary}</Typography>}
        </Stack>

        {booking.failed && (
          <Typography variant="body2" color="error">
            No pudimos cargar la disponibilidad. Recargá la página para intentar de nuevo.
          </Typography>
        )}

        <Step label="Día">
          <ToggleButtonGroup
            exclusive
            value={booking.date}
            onChange={(_, iso: string | null) => iso && booking.selectDate(iso)}
            aria-label="Día"
            className="booking-days"
          >
            {booking.days.map((d) => (
              <ToggleButton key={d.iso} value={d.iso} disabled={d.closed} aria-label={dayLabel(d)}>
                <Stack sx={{ alignItems: "center" }}>
                  <Typography component="span" sx={{ fontSize: 12, lineHeight: "16px", textTransform: "capitalize" }}>
                    {d.weekday}
                  </Typography>
                  <Typography component="span" sx={{ fontSize: 17, lineHeight: "22px", fontWeight: 700 }}>
                    {d.day}
                  </Typography>
                </Stack>
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Step>

        <Step label="Duración">
          {booking.durations.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Este día no alcanza para la reserva mínima.
            </Typography>
          ) : (
            <Select<number | "">
              size="small"
              displayEmpty
              value={booking.duration ?? ""}
              onChange={(e) => booking.selectDuration(Number(e.target.value))}
              inputProps={{ "aria-label": "Duración" }}
              renderValue={(v: number | "") => (v === "" ? "Elegí cuánto tiempo" : formatDuration(v))}
              sx={{ color: booking.duration === null ? "text.secondary" : "text.primary" }}
            >
              {booking.durations.map((m) => (
                <MenuItem key={m} value={m}>
                  {formatDuration(m)}
                </MenuItem>
              ))}
            </Select>
          )}
        </Step>

        {booking.duration !== null && (
          <Step label="Horario">
            {booking.loading ? (
              <Skeleton variant="rounded" height={84} />
            ) : booking.slots.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                No quedan horarios libres de {formatDuration(booking.duration)} este día. Probá con otro día o
                con menos tiempo.
              </Typography>
            ) : (
              <ToggleButtonGroup
                exclusive
                value={booking.start}
                onChange={(_, start: number | null) => start !== null && booking.selectStart(start)}
                aria-label="Horario de inicio"
                className="booking-slots"
              >
                {booking.slots.map((s) => (
                  <ToggleButton key={s.start} value={s.start} aria-label={`De ${s.label}`}>
                    {formatMinutes(s.start)}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            )}
          </Step>
        )}

        {booking.selection && selectedDay && (
          <Typography variant="body2" aria-live="polite">
            <Typography component="span" variant="body2" sx={{ fontWeight: 600, textTransform: "capitalize" }}>
              {dayLabel(selectedDay)}
            </Typography>
            {" · "}
            {formatMinutes(booking.selection.start)} a {formatMinutes(booking.selection.start + booking.selection.duration)}
            {" · "}
            {formatDuration(booking.selection.duration)}
          </Typography>
        )}

        <Button variant="contained" size="large" disabled fullWidth>
          {booking.selection ? "Reservar" : "Elegí día, duración y horario"}
        </Button>
      </Stack>
    </Paper>
  );
}
