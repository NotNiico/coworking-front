import type { CSSProperties } from "react";
import type { CSSObject } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface TypographyVariants {
    display: CSSProperties;
    sectionTitle: CSSProperties;
    metaText: CSSProperties;
  }
  interface TypographyVariantsOptions {
    display?: CSSObject;
    sectionTitle?: CSSObject;
    metaText?: CSSObject;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    display: true;
    sectionTitle: true;
    metaText: true;
  }
}
