import type { ReactNode } from "react";
import {
  Alert,
  Button,
  Divider,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import type { BookingState } from "../hooks/useBookingSelection";
import type { QuoteState } from "../hooks/useQuote";
import { formatDuration, formatPesos } from "../utils/format";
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

interface BookingFormProps {
  booking: BookingState;
  quote: QuoteState;
  onReserve: () => void;
  reserving: boolean;
  reserveError: string | null;
  needsSignIn: boolean;
}

export default function BookingForm({
  booking,
  quote,
  onReserve,
  reserving,
  reserveError,
  needsSignIn,
}: BookingFormProps) {
  const selectedDay = booking.days.find((d) => d.iso === booking.date);
  const q = quote.quote;
  const fullDayAvailable =
    q !== null &&
    q.dailyCapApplied &&
    q.fullDayMinutes !== null &&
    q.minutes < q.fullDayMinutes &&
    booking.durations.includes(q.fullDayMinutes);

  return (
    <Stack spacing={3}>
      {booking.failed && (
        <Typography variant="body2" color="error">
          No se pudo cargar la disponibilidad. Recargá la página para intentar
          nuevamente.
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
            <ToggleButton
              key={d.iso}
              value={d.iso}
              disabled={d.closed}
              aria-label={dayLabel(d)}
            >
              <Stack sx={{ alignItems: "center" }}>
                <Typography
                  component="span"
                  sx={{
                    fontSize: 12,
                    lineHeight: "16px",
                    textTransform: "capitalize",
                  }}
                >
                  {d.weekday}
                </Typography>
                <Typography
                  component="span"
                  sx={{ fontSize: 17, lineHeight: "22px", fontWeight: 700 }}
                >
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
            El horario de este día no permite la duración mínima de reserva.
          </Typography>
        ) : (
          <Select<number | "">
            size="small"
            displayEmpty
            value={booking.duration ?? ""}
            onChange={(e) => booking.selectDuration(Number(e.target.value))}
            inputProps={{ "aria-label": "Duración" }}
            renderValue={(v: number | "") =>
              v === "" ? "Elegí cuánto tiempo" : formatDuration(v)
            }
            sx={{
              color:
                booking.duration === null ? "text.secondary" : "text.primary",
            }}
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
              No hay horarios disponibles de {formatDuration(booking.duration)}{" "}
              para este día. Podés elegir otro día o una duración menor.
            </Typography>
          ) : (
            <ToggleButtonGroup
              exclusive
              value={booking.start}
              onChange={(_, start: number | null) =>
                start !== null && booking.selectStart(start)
              }
              aria-label="Horario de inicio"
            >
              {booking.slots.map((s) => (
                <ToggleButton
                  key={s.start}
                  value={s.start}
                  aria-label={`De ${s.label}`}
                >
                  {formatMinutes(s.start)}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          )}
        </Step>
      )}

      {booking.selection && selectedDay && (
        <Stack spacing={1.5}>
          <Divider />
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textTransform: "none" }}
          >
            <Typography
              component="span"
              variant="body2"
              sx={{ textTransform: "capitalize" }}
            >
              {dayLabel(selectedDay)}
            </Typography>
            {" · "}
            {formatMinutes(booking.selection.start)} a{" "}
            {formatMinutes(
              booking.selection.start + booking.selection.duration,
            )}
          </Typography>

          {quote.loading && <Skeleton width={200} height={28} />}

          {quote.error && (
            <Typography variant="body2" color="error">
              {quote.error}
            </Typography>
          )}

          {q && (
            <Stack spacing={0.75} aria-live="polite">
              <Stack
                direction="row"
                sx={{ justifyContent: "space-between", alignItems: "baseline" }}
              >
                <Typography variant="body1">
                  {formatDuration(q.minutes)}
                </Typography>
                <Typography
                  sx={{ fontSize: 22, lineHeight: "28px", fontWeight: 700 }}
                >
                  {formatPesos(q.total)}
                </Typography>
              </Stack>
              {q.dailyCapApplied && (
                <Typography variant="metaText">
                  A {formatPesos(q.hourlyPrice)} / hora el total sería{" "}
                  {formatPesos(q.hourlySubtotal)}. Se aplica el precio por día.
                </Typography>
              )}
              {fullDayAvailable && q.fullDayMinutes !== null && (
                <Button
                  variant="text"
                  size="small"
                  onClick={() => booking.selectFullDay(q.fullDayMinutes!)}
                  sx={{
                    alignSelf: "flex-start",
                    px: 0,
                    color: "secondary.main",
                  }}
                >
                  Por el mismo precio, podés reservar el día completo (
                  {formatDuration(q.fullDayMinutes)})
                </Button>
              )}
            </Stack>
          )}
        </Stack>
      )}

      <Stack spacing={1}>
        {reserveError && <Alert severity="error">{reserveError}</Alert>}
        <Button
          variant="contained"
          size="large"
          fullWidth
          disabled={!booking.selection || !q}
          loading={reserving}
          onClick={onReserve}
        >
          {booking.selection ? "Reservar" : "Elegí día, duración y horario"}
        </Button>
        {needsSignIn && booking.selection && q && (
          <Typography variant="metaText" sx={{ textAlign: "center" }}>
            Para completar la reserva, iniciá sesión o creá una cuenta. Tu
            selección se guardará y podrás continuar desde donde la dejaste.
          </Typography>
        )}
        {!needsSignIn && booking.selection && q && (
          <Typography variant="metaText" sx={{ textAlign: "center" }}>
            El horario queda reservado durante 15 minutos para completar el
            pago.
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}
