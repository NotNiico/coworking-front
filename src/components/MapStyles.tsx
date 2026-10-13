import { GlobalStyles } from "@mui/material";

export default function MapStyles() {
  return (
    <GlobalStyles
      styles={(theme) => ({
        ".leaflet-container": {
          background: theme.palette.background.default,
          fontFamily: theme.typography.fontFamily,
        },
        ".space-pin": {
          width: 22,
          height: 22,
          borderRadius: "11px",
          background: theme.palette.text.primary,
          border: `4px solid ${theme.palette.common.white}`,
          boxShadow: "0 1px 4px rgba(0, 0, 0, 0.35)",
        },
        ".org-pin-anchor": {
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          pointerEvents: "none",
        },
        ".org-pin": {
          pointerEvents: "auto",
          padding: "6px 10px",
          borderRadius: "16px",
          background: theme.palette.text.primary,
          color: theme.palette.common.white,
          fontSize: 13,
          lineHeight: "16px",
          fontWeight: 700,
          whiteSpace: "nowrap",
          boxShadow: "0 1px 4px rgba(0, 0, 0, 0.3)",
          cursor: "pointer",
          transition: "background-color 150ms ease",
        },
        ".org-pin.org-pin-selected": {
          background: theme.palette.secondary.main,
        },
        ".leaflet-bar.leaflet-control-zoom": {
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: "none",
        },
        ".leaflet-control-zoom a": {
          color: theme.palette.text.primary,
          background: theme.palette.background.paper,
        },
      })}
    />
  );
}
