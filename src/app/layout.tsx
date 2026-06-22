import type { Metadata } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fabrício Gonçalvez: todos os links, produtos e comunidades",
  description:
    "O ponto de partida para o ecossistema do Fabrício Gonçalvez: Quants, Confraria, treinamentos, curso gratuito, YouTube e mais. Encontre tudo em um só lugar.",
  metadataBase: new URL("https://fabriciogoncalvez.com"),
  openGraph: {
    title: "Fabrício Gonçalvez: todos os links em um só lugar",
    description:
      "Quants, Confraria, treinamentos, curso gratuito, YouTube e o ecossistema completo.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text">{children}</body>
    </html>
  );
}
