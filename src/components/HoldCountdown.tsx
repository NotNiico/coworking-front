import { Paper, Stack, Typography } from "@mui/material";
import ScheduleRounded from "@mui/icons-material/ScheduleRounded";
import { formatCountdown } from "../utils/format";

export default function HoldCountdown({ holdUntil, now }: { holdUntil: string; now: number }) {
  return (
    <Paper variant="outlined" sx={{ borderRadius: 4, p: 2.5, bgcolor: "background.default" }}>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", color: "text.secondary" }}>
          <ScheduleRounded sx={{ fontSize: 20 }} />
          <Typography variant="body2" sx={{ color: "inherit" }}>
            Tiempo restante para pagar
          </Typography>
        </Stack>
        <Typography
          aria-live="off"
          sx={{ fontSize: 28, lineHeight: "34px", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
        >
          {formatCountdown(new Date(holdUntil).getTime() - now)}
        </Typography>
      </Stack>
    </Paper>
  );
}
