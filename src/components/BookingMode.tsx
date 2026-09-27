import { Stack, Tooltip, Typography } from "@mui/material";
import CheckRounded from "@mui/icons-material/CheckRounded";
import ScheduleRounded from "@mui/icons-material/ScheduleRounded";
import { BOOKING_MODE } from "../utils/format";

export default function BookingMode({ requiresApproval, large = false }: { requiresApproval: boolean; large?: boolean }) {
  const mode = requiresApproval ? BOOKING_MODE.approval : BOOKING_MODE.instant;
  const Icon = requiresApproval ? ScheduleRounded : CheckRounded;

  return (
    <Tooltip title={mode.help} placement="bottom-start" enterDelay={300}>
      <Stack
        direction="row"
        spacing={large ? 1 : 0.75}
        sx={{ alignItems: "center", width: "fit-content", color: requiresApproval ? "text.secondary" : "secondary.main" }}
      >
        <Icon sx={{ fontSize: large ? 20 : 16 }} />
        <Typography variant={large ? "body1" : "metaText"} sx={{ color: "inherit", fontWeight: 500 }}>
          {mode.label}
        </Typography>
      </Stack>
    </Tooltip>
  );
}
