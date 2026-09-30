import { Stack, Typography } from "@mui/material";
import FiberManualRecordRounded from "@mui/icons-material/FiberManualRecordRounded";
import type { StatusColor } from "../utils/reservations";

const COLOR: Record<StatusColor, string> = {
  success: "success.main",
  warning: "warning.main",
  error: "error.main",
  default: "text.secondary",
};

export default function StatusLabel({ label, color }: { label: string; color: StatusColor }) {
  return (
    <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", color: COLOR[color] }}>
      <FiberManualRecordRounded sx={{ fontSize: 10 }} />
      <Typography component="span" sx={{ fontSize: 13, lineHeight: "18px", fontWeight: 600, color: "inherit" }}>
        {label}
      </Typography>
    </Stack>
  );
}
