import { List, ListItem, Stack, Typography } from "@mui/material";
import type { CoworkingSpaceDto } from "../services/coworkingEndpoints";
import { DAY_NAMES, formatDuration, WEEK_ORDER } from "../utils/format";

type Space = Pick<
  CoworkingSpaceDto,
  "businessHours" | "minDurationMinutes" | "maxDurationMinutes"
>;

export default function WeeklySchedule({ space }: { space: Space }) {
  const today = new Date().getDay();
  const byDay = new Map(space.businessHours.map((h) => [h.dayOfWeek, h]));
  const sameLimits = space.minDurationMinutes === space.maxDurationMinutes;

  return (
    <Stack spacing={2}>
      <Typography variant="h3" component="h2">
        Horario
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {sameLimits
          ? `Se reserva por ${formatDuration(space.minDurationMinutes)}.`
          : `Podes reservar desde ${formatDuration(space.minDurationMinutes)} hasta ${formatDuration(space.maxDurationMinutes)}, en bloques de ${formatDuration(space.minDurationMinutes)}, dentro del horario disponible.`}
      </Typography>

      <List disablePadding sx={{ maxWidth: 420 }}>
        {WEEK_ORDER.map((day) => {
          const hours = byDay.get(day);
          const open = hours?.isOpen ?? false;
          const isToday = day === today;
          return (
            <ListItem
              key={day}
              disableGutters
              aria-current={isToday ? "date" : undefined}
              sx={{
                justifyContent: "space-between",
                py: 1.25,
                borderBottom: 1,
                borderColor: "divider",
              }}
            >
              <Typography
                variant="body1"
                sx={{ fontWeight: isToday ? 700 : 400 }}
              >
                {DAY_NAMES[day]}
                {isToday && (
                  <Typography
                    component="span"
                    variant="metaText"
                    sx={{ ml: 1, color: "secondary.main", fontWeight: 600 }}
                  >
                    hoy
                  </Typography>
                )}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: isToday ? 700 : 400,
                  color: open ? "text.primary" : "text.disabled",
                }}
              >
                {open && hours
                  ? `${hours.openTime} - ${hours.closeTime}`
                  : "Cerrado"}
              </Typography>
            </ListItem>
          );
        })}
      </List>
    </Stack>
  );
}
