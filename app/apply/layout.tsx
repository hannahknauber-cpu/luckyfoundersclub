import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bewerben",
  description:
    "Bewirb dich in zwei Minuten für den Lucky Founders Club, die Community für Gründer*innen aus ganz Deutschland.",
};

export default function ApplyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
