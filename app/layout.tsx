import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.luckyfounders.club";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lucky Founders Club – Kreative Gründer*innenstories aus Deutschland",
    template: "%s | Lucky Founders Club",
  },
  description:
    "Kreative Gründer*innenstories aus Deutschland: Der Lucky Founders Club porträtiert Founder in Stuttgart, bald auch in weiteren Städten.",
  keywords: [
    "Lucky Founders Club",
    "Gründer Community",
    "Startup Stuttgart",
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
    title: "Lucky Founders Club – Kreative Gründer*innenstories aus Deutschland",
    description:
      "Porträts, Reels und ein Netzwerk für kreative Gründer*innen, angefangen in Stuttgart.",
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
    title: "Lucky Founders Club – Kreative Gründer*innenstories aus Deutschland",
    description:
      "Porträts, Reels und ein Netzwerk für kreative Gründer*innen, angefangen in Stuttgart.",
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
    icon: "/favicon.svg",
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
