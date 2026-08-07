import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Talento de Llano",
  description:
    "Plataforma para conectar talento futbolístico con visores y oportunidades reales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}