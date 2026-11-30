import { Box } from "@mui/material";
import { clay } from "../theme/primitives";

const RADIUS_RATIO = 0.2333;

const SEATS = [
  [102, 60],
  [81, 96.4],
  [39, 96.4],
  [18, 60],
  [39, 23.6],
];

export default function BrandMark({ size }: { size: number }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 120 120"
      aria-hidden
      sx={{
        width: size,
        height: size,
        borderRadius: `${Math.round(size * RADIUS_RATIO)}px`,
        bgcolor: "text.primary",
        color: "background.default",
        display: "block",
        flexShrink: 0,
        "& .accent": { color: clay[500] },
      }}
    >
      <circle cx="60" cy="60" r="22" fill="none" stroke="currentColor" strokeWidth="11" />
      <path className="accent" d="M60 38 A22 22 0 0 1 82 60" fill="none" stroke="currentColor" strokeWidth="11" />
      {SEATS.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill="currentColor" />
      ))}
      <circle className="accent" cx="81" cy="23.6" r="6" fill="currentColor" />
    </Box>
  );
}
