import { Link, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { fonts } from "../theme/primitives";
import BrandMark from "./BrandMark";

export default function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      component={RouterLink}
      to="/"
      underline="none"
      color="text.primary"
      aria-label="Optimeet Coworking, ir al inicio"
      sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}
    >
      <BrandMark size={compact ? 24 : 30} />
      <Typography component="span" sx={{ fontFamily: fonts.display, fontSize: compact ? 22 : 28, lineHeight: compact ? "22px" : "28px" }}>
        Optimeet
      </Typography>
      <Typography component="span" variant="metaText" sx={{ fontWeight: 500 }}>
        coworking
      </Typography>
    </Link>
  );
}
