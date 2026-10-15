import { Link, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

type AuthSwitchProps = { prompt: string; label: string } & (
  | { to: string; state?: unknown; onClick?: never }
  | { onClick: () => void; to?: never; state?: never }
);

export default function AuthSwitch({ prompt, label, to, state, onClick }: AuthSwitchProps) {
  return (
    <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", pt: 1 }}>
      {prompt}{" "}
      {to !== undefined ? (
        <Link component={RouterLink} to={to} state={state} underline="hover">
          {label}
        </Link>
      ) : (
        <Link component="button" type="button" onClick={onClick} underline="hover" sx={{ verticalAlign: "baseline" }}>
          {label}
        </Link>
      )}
    </Typography>
  );
}
