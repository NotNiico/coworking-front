import type { CSSProperties } from "react";
import type { CSSObject } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface TypographyVariants {
    display: CSSProperties;
    pageTitle: CSSProperties;
    sectionTitle: CSSProperties;
    metaText: CSSProperties;
  }
  interface TypographyVariantsOptions {
    display?: CSSObject;
    pageTitle?: CSSObject;
    sectionTitle?: CSSObject;
    metaText?: CSSObject;
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    inline: true;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    display: true;
    pageTitle: true;
    sectionTitle: true;
    metaText: true;
  }
}
