import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Diana Souza | Nail Designer",
  description:
    "Agende seu atendimento com Diana Souza. Manicure, esmaltação em gel, spa dos pés e cuidados especiais.",
  keywords: [
    "Diana Souza",
    "Nail Designer",
    "manicure",
    "pedicure",
    "esmaltação em gel",
    "spa dos pés",
  ],
  openGraph: {
    title: "Diana Souza | Nail Designer",
    description: "Beleza, cuidado e delicadeza em cada detalhe.",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
