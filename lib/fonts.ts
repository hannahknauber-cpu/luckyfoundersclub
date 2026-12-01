import localFont from "next/font/local";
import { DM_Sans } from "next/font/google";

/* Markenschrift GT Maru (Grilli Type, Web-Lizenz vorhanden) */
export const displayFont = localFont({
  src: [{ path: "../public/fonts/GT-Maru-Bold.woff", weight: "700", style: "normal" }],
  variable: "--lfc-display",
  display: "swap",
  fallback: ["ui-rounded", "system-ui", "sans-serif"],
});

export const textFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--lfc-text",
  display: "swap",
});
