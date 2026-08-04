/**
 * Brew Haven — Shared Tailwind Config
 * "Cinematic Noir" design system tokens (colors, type scale, spacing, radii).
 * Loaded on every page right after the Tailwind CDN script.
 */
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-primary": "#452a16",
        "outline-variant": "#50453e",
        "tertiary-fixed-dim": "#acccd6",
        "primary-container": "#6f4e37",
        "surface-container-highest": "#383431",
        "surface-tint": "#eabda0",
        "on-error-container": "#ffdad6",
        "on-error": "#690005",
        "inverse-primary": "#79573f",
        "tertiary-fixed": "#c8e8f3",
        "secondary": "#e9c349",
        "outline": "#9c8e86",
        "on-tertiary": "#15343d",
        "inverse-on-surface": "#34302d",
        "error-container": "#93000a",
        "on-tertiary-fixed-variant": "#2d4b54",
        "tertiary": "#acccd6",
        "surface-dim": "#161311",
        "surface-container-high": "#2d2927",
        "on-secondary-container": "#342800",
        "error": "#ffb4ab",
        "primary-fixed-dim": "#eabda0",
        "primary": "#eabda0",
        "surface-container-low": "#1e1b19",
        "on-background": "#e9e1dd",
        "surface": "#161311",
        "primary-fixed": "#ffdcc6",
        "on-secondary-fixed": "#241a00",
        "on-secondary-fixed-variant": "#574500",
        "on-primary-container": "#eec1a4",
        "surface-bright": "#3d3836",
        "on-tertiary-fixed": "#001f27",
        "on-tertiary-container": "#b0d0db",
        "surface-variant": "#383431",
        "on-primary-fixed": "#2d1604",
        "on-surface": "#e9e1dd",
        "surface-container": "#231f1d",
        "surface-container-lowest": "#110e0c",
        "secondary-fixed": "#ffe088",
        "secondary-fixed-dim": "#e9c349",
        "background": "#161311",
        "tertiary-container": "#3c5a63",
        "secondary-container": "#af8d11",
        "on-primary-fixed-variant": "#5f402a",
        "on-secondary": "#3c2f00",
        "inverse-surface": "#e9e1dd",
        "on-surface-variant": "#d4c3ba"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "margin-desktop": "80px",
        "gutter": "24px",
        "margin-mobile": "24px",
        "unit": "8px",
        "section-gap": "160px",
        "container-max": "1440px"
      },
      fontFamily: {
        "display-mobile": ["Playfair Display", "serif"],
        "label-caps": ["Plus Jakarta Sans", "sans-serif"],
        "headline-lg": ["Playfair Display", "serif"],
        "body-md": ["Plus Jakarta Sans", "sans-serif"],
        "body-lg": ["Plus Jakarta Sans", "sans-serif"],
        "display-lg": ["Playfair Display", "serif"],
        "headline-md": ["Playfair Display", "serif"]
      },
      fontSize: {
        "display-mobile": ["48px", { lineHeight: "54px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "label-caps": ["12px", { lineHeight: "16px", letterSpacing: "0.15em", fontWeight: "600" }],
        "headline-lg": ["48px", { lineHeight: "56px", fontWeight: "600" }],
        "headline-lg-mobile": ["32px", { lineHeight: "38px", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "28px", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "32px", fontWeight: "400" }],
        "display-lg": ["84px", { lineHeight: "92px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["32px", { lineHeight: "40px", fontWeight: "600" }]
      }
    }
  }
};
