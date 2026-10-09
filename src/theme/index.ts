import { createTheme, alpha } from "@mui/material/styles";
import type { TypographyVariantsOptions } from "@mui/material/styles";
import { clay, common, fonts, ink, radius, sand, status } from "./primitives";

const SM = "@media (min-width:600px)";
const MD = "@media (min-width:900px)";
const LG = "@media (min-width:1200px)";

const typography: TypographyVariantsOptions = {
  fontFamily: fonts.text,
  h1: { fontSize: 40, lineHeight: "44px", fontWeight: 700, letterSpacing: "-0.8px" },
  h2: { fontSize: 28, lineHeight: "32px", fontWeight: 700, letterSpacing: "-0.3px" },
  h3: { fontSize: 22, lineHeight: "26px", fontWeight: 700 },
  h4: { fontSize: 18, lineHeight: "24px", fontWeight: 600 },
  h5: { fontSize: 17, lineHeight: "22px", fontWeight: 600 },
  h6: { fontSize: 15, lineHeight: "21px", fontWeight: 600 },
  subtitle1: { fontSize: 17, lineHeight: "26px", fontWeight: 400 },
  subtitle2: { fontSize: 15, lineHeight: "22px", fontWeight: 500 },
  body1: { fontSize: 16, lineHeight: "25px" },
  body2: { fontSize: 14, lineHeight: "21px" },
  caption: { fontSize: 13, lineHeight: "18px" },
  overline: { fontSize: 12, lineHeight: "16px", fontWeight: 600, letterSpacing: "1.6px", textTransform: "uppercase" },
  button: { fontSize: 14, lineHeight: "17px", fontWeight: 600, textTransform: "none", letterSpacing: 0 },

  display: {
    fontFamily: fonts.display,
    fontWeight: 400,
    fontSize: 52,
    lineHeight: "50px",
    letterSpacing: "-1px",
    [SM]: { fontSize: 88, lineHeight: "82px", letterSpacing: "-1.8px" },
    [MD]: { fontSize: 120, lineHeight: "110px", letterSpacing: "-2.4px" },
    [LG]: { fontSize: 144, lineHeight: "132px", letterSpacing: "-3px" },
  },
  pageTitle: {
    fontFamily: fonts.display,
    fontWeight: 400,
    fontSize: 40,
    lineHeight: "42px",
    letterSpacing: "-0.6px",
    [MD]: { fontSize: 64, lineHeight: "64px", letterSpacing: "-1.2px" },
    [LG]: { fontSize: 72, lineHeight: "72px", letterSpacing: "-1.4px" },
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontWeight: 400,
    fontSize: 30,
    lineHeight: "32px",
    letterSpacing: "-0.3px",
    [MD]: { fontSize: 42, lineHeight: "44px", letterSpacing: "-0.4px" },
  },
  metaText: { fontSize: 13, lineHeight: "19px" },
};

const VARIANT_MAPPING = {
  display: "h1",
  pageTitle: "h1",
  sectionTitle: "h2",
  metaText: "span",
} as const;

export function buildTheme() {
  return createTheme({
    palette: {
      mode: "light",
      primary: { main: ink[900], contrastText: common.white },
      secondary: { main: clay[500], contrastText: common.white },
      background: { default: sand[50], paper: common.white },
      text: {
        primary: ink[900],
        secondary: ink[500],
        disabled: alpha(ink[500], 0.55),
      },
      divider: sand[200],
      success: { main: status.success },
      warning: { main: status.warning },
      error: { main: status.error },
      info: { main: clay[500] },
    },

    typography,
    shape: { borderRadius: 0 },
    spacing: 8,

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { scrollBehavior: "smooth" },
          "@media (prefers-reduced-motion: reduce)": {
            html: { scrollBehavior: "auto" },
            "*, *::before, *::after": {
              animationDuration: "0.01ms !important",
              transitionDuration: "0.01ms !important",
            },
          },
          body: {
            backgroundColor: sand[50],
            color: ink[900],
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
          },
          img: { display: "block" },
          "input::-ms-reveal, input::-ms-clear": { display: "none" },
          ":focus-visible": {
            outline: `2px solid ${ink[900]}`,
            outlineOffset: 3,
          },
        },
      },

      MuiTypography: {
        defaultProps: { variantMapping: VARIANT_MAPPING },
        variants: [
          {
            props: { variant: "metaText" },
            style: { color: ink[500] },
          },
        ],
      },

      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: radius.control,
            padding: "10px 20px",
            fontWeight: 600,
            fontSize: 15,
            lineHeight: "20px",
            transition: "background-color 150ms ease, border-color 150ms ease, color 150ms ease",
          },
          contained: {
            backgroundColor: ink[900],
            color: common.white,
            "&:hover": { backgroundColor: alpha(ink[900], 0.86) },
            "&.Mui-disabled": {
              backgroundColor: sand[200],
              color: alpha(ink[500], 0.7),
            },
          },
          outlined: {
            borderColor: alpha(ink[900], 0.28),
            color: ink[900],
            "&:hover": { borderColor: ink[900], backgroundColor: alpha(ink[900], 0.04) },
          },
          text: {
            color: ink[900],
            "&:hover": { backgroundColor: alpha(ink[900], 0.05) },
          },
          sizeLarge: { padding: "15px 28px", fontSize: 16, lineHeight: "20px" },
          sizeSmall: { padding: "7px 14px", fontSize: 13, lineHeight: "18px" },
        },
        variants: [
          {
            props: { variant: "inline" },
            style: {
              width: "fit-content",
              marginLeft: -20,
              color: ink[900],
              "&:hover": { backgroundColor: alpha(ink[900], 0.05) },
            },
          },
          { props: { variant: "inline", size: "small" }, style: { marginLeft: -14 } },
          { props: { variant: "inline", size: "large" }, style: { marginLeft: -28 } },
          {
            props: { variant: "inline", color: "secondary" },
            style: {
              color: clay[500],
              "&:hover": { backgroundColor: alpha(clay[500], 0.08) },
            },
          },
        ],
      },

      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            height: 36,
            fontSize: 14,
            fontWeight: 500,
            backgroundColor: common.white,
            border: `1px solid ${sand[200]}`,
            color: ink[900],
            transition: "background-color 150ms ease, border-color 150ms ease, color 150ms ease",
            "& .MuiChip-label": { paddingLeft: 14, paddingRight: 14 },
            "&.MuiChip-clickable:hover": { borderColor: ink[500], backgroundColor: common.white },
            "&.Mui-focusVisible": { backgroundColor: common.white },
          },
          filled: {
            "&.MuiChip-colorPrimary": {
              backgroundColor: ink[900],
              color: common.white,
              borderColor: ink[900],
              "&.MuiChip-clickable:hover": { backgroundColor: ink[900] },
            },
          },
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: "none", boxShadow: "none" },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: { backgroundColor: "transparent" },
        },
      },

      MuiCardActionArea: {
        styleOverrides: {
          root: {
            "& .MuiCardActionArea-focusHighlight": { display: "none" },
            "&:hover .space-card-name": { textDecoration: "underline", textUnderlineOffset: "4px" },
            "& .space-card-media::after": {
              content: '""',
              position: "absolute",
              inset: 0,
              backgroundColor: alpha(common.black, 0.12),
              opacity: 0,
              transition: "opacity 250ms ease",
              pointerEvents: "none",
            },
            "& .space-card-media .MuiCardMedia-root": {
              transition: "transform 250ms ease",
            },
            "& .space-card-cta": {
              color: common.white,
              textShadow: `0 1px 2px ${alpha(common.black, 0.35)}`,
              opacity: 0,
              transition: "opacity 250ms ease",
              zIndex: 1,
            },
            "&:hover .space-card-media::after, &:focus-visible .space-card-media::after": { opacity: 1 },
            "&:hover .space-card-media .MuiCardMedia-root, &:focus-visible .space-card-media .MuiCardMedia-root": {
              transform: "scale(1.03)",
            },
            "&:hover .space-card-cta, &:focus-visible .space-card-cta": { opacity: 1 },
          },
        },
      },

      MuiCardContent: {
        styleOverrides: {
          root: { padding: "12px 0", "&:last-child": { paddingBottom: 0 } },
        },
      },

      MuiCardMedia: {
        styleOverrides: {
          root: { backgroundColor: sand[200] },
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: radius.control,
            backgroundColor: common.white,
            fontSize: 16,
            color: ink[900],
            "& .MuiOutlinedInput-notchedOutline": { borderColor: sand[300], padding: "0 11px" },
            "&.MuiInputBase-sizeSmall": { fontSize: 14 },
            "&.MuiInputBase-sizeSmall .MuiOutlinedInput-notchedOutline": { padding: "0 9px" },
            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: ink[500] },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: clay[500],
              borderWidth: 1,
            },
          },
          input: {
            padding: "14px 16px",
            lineHeight: "22px",
            height: 22,
            ".MuiInputBase-sizeSmall &": { padding: "8px 14px", lineHeight: "20px", height: 20 },
          },
          adornedEnd: { paddingRight: 10 },
        },
      },

      MuiInputLabel: {
        styleOverrides: {
          outlined: {
            fontSize: 15,
            lineHeight: "22px",
            color: ink[500],
            transform: "translate(16px, 14px) scale(1)",
            "&.MuiInputLabel-sizeSmall": { fontSize: 14, lineHeight: "20px", transform: "translate(14px, 8px) scale(1)" },
            "&.MuiInputLabel-shrink": { transform: "translate(16px, -10px) scale(0.8)" },
            "&.MuiInputLabel-shrink.MuiInputLabel-sizeSmall": { transform: "translate(14px, -9px) scale(0.8)" },
            "&.Mui-focused": { color: clay[500] },
          },
        },
      },

      MuiSelect: {
        styleOverrides: {
          select: { paddingRight: "36px !important" },
          icon: { color: ink[500], right: 10 },
        },
      },

      MuiMenu: {
        styleOverrides: {
          paper: {
            border: `1px solid ${sand[200]}`,
            borderRadius: 12,
            marginTop: 6,
          },
        },
      },

      MuiMenuItem: {
        styleOverrides: {
          root: {
            fontSize: 14,
            "&.Mui-selected": { backgroundColor: sand[50] },
            "&.Mui-selected:hover": { backgroundColor: sand[50] },
          },
        },
      },

      MuiTabs: {
        styleOverrides: {
          root: { minHeight: 44 },
          indicator: { height: 2, backgroundColor: ink[900] },
        },
      },

      MuiTab: {
        styleOverrides: {
          root: {
            minHeight: 44,
            minWidth: 0,
            padding: "10px 0",
            marginRight: 28,
            fontSize: 15,
            lineHeight: "22px",
            fontWeight: 600,
            textTransform: "none",
            color: ink[500],
            "&.Mui-selected": { color: ink[900] },
          },
        },
      },

      MuiDialog: {
        styleOverrides: {
          paper: { borderRadius: 16, padding: 8 },
        },
      },

      MuiToggleButtonGroup: {
        styleOverrides: {
          root: {
            gap: 8,
            flexWrap: "wrap",
            "&.booking-days": { flexWrap: "nowrap", overflowX: "auto", paddingBottom: 4 },
          },
          grouped: {
            margin: 0,
            border: `1px solid ${sand[200]}`,
            "&:not(:first-of-type)": { borderLeft: `1px solid ${sand[200]}`, marginLeft: 0 },
            "&.Mui-disabled": { border: `1px solid ${sand[200]}` },
          },
        },
      },

      MuiToggleButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            padding: "8px 14px",
            fontSize: 14,
            lineHeight: "20px",
            fontWeight: 600,
            textTransform: "none",
            color: ink[900],
            backgroundColor: common.white,
            flexShrink: 0,
            "&:hover": { backgroundColor: sand[50], borderColor: ink[500] },
            "&.Mui-selected, &.Mui-selected:hover": {
              backgroundColor: ink[900],
              borderColor: ink[900],
              color: common.white,
            },
            "&.Mui-disabled": { color: alpha(ink[500], 0.45), backgroundColor: "transparent" },
          },
        },
      },

      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: ink[900],
            color: common.white,
            fontSize: 13,
            lineHeight: "19px",
            padding: "8px 12px",
            borderRadius: 8,
            maxWidth: 260,
          },
        },
      },

      MuiSkeleton: {
        styleOverrides: {
          root: { backgroundColor: sand[200] },
        },
      },

      MuiLink: {
        defaultProps: { underline: "hover" },
        styleOverrides: {
          root: { color: ink[900], textDecorationColor: clay[500] },
        },
      },

      MuiDivider: {
        styleOverrides: { root: { borderColor: sand[200] } },
      },

      MuiAlert: {
        styleOverrides: { root: { borderRadius: 12, fontSize: 14 } },
      },
    },
  });
}
