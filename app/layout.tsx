import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.luckyfounders.club";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lucky Founders Club – Gründer*innenstories aus Deutschland",
    template: "%s | Lucky Founders Club",
  },
  description:
    "Gründer*innenstories aus Deutschland: Der Lucky Founders Club porträtiert Founder, erzählt, wie ihre Marken entstanden sind, und bringt sie zusammen.",
  keywords: [
    "Lucky Founders Club",
    "Gründer Community",
    "Startup Deutschland",
    "Founder Netzwerk",
    "Gründer*innen",
    "Startup Community",
  ],
  authors: [{ name: "Lucky Founders Club" }],
  creator: "Lucky Founders Club",
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    siteName: "Lucky Founders Club",
    title: "Lucky Founders Club – Gründer*innenstories aus Deutschland",
    description:
      "Porträts, Reels und ein Netzwerk für Gründer*innen in Deutschland.",
    images: [
      {
        url: "/lfc/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lucky Founders Club",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucky Founders Club – Gründer*innenstories aus Deutschland",
    description:
      "Porträts, Reels und ein Netzwerk für Gründer*innen in Deutschland.",
    images: ["/lfc/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/LFC_Logo_Black_White.png", type: "image/png" },
    ],
    apple: "/LFC_Logo_Black_White.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body
        className="antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
