import { DM_Sans, Nunito } from "next/font/google";

/* Nunito ist der runde Ersatz für die Markenschrift GT Maru,
   bis eine Web-Lizenz von Grilli Type vorliegt. */
export const displayFont = Nunito({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--lfc-display",
  display: "swap",
});

export const textFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--lfc-text",
  display: "swap",
});
