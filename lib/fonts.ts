import localFont from "next/font/local";

/* Markenschrift GT Maru (Grilli Type, Web-Lizenz vorhanden) */
export const displayFont = localFont({
  src: [{ path: "../public/fonts/GT-Maru-Bold.woff", weight: "700", style: "normal" }],
  variable: "--lfc-display",
  display: "swap",
  fallback: ["ui-rounded", "system-ui", "sans-serif"],
});

/* Textschrift DM Sans, selbst gehostet aus dem npm-Paket @fontsource-variable/dm-sans
   (kein Abruf bei Google während des Builds, keine Verbindung zu Google beim Besuch) */
export const textFont = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
      weight: "100 1000",
      style: "normal",
    },
  ],
  variable: "--lfc-text",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
