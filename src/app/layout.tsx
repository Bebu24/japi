import type { Metadata } from "next";
import { Caprasimo, Nunito_Sans } from "next/font/google";
import "./globals.css";

// Caprasimo ships a single weight (400); non-variable fonts need it stated.
const caprasimo = Caprasimo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-caprasimo",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Japi — Obleas y dulces tradicionales",
  description:
    "Obleas, ciruelas rellenas y bombones cubiertos artesanales. Pedidos para eventos especiales.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${caprasimo.variable} ${nunitoSans.variable}`}>
      <body className="font-body text-japi-navy antialiased">{children}</body>
    </html>
  );
}