import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./globals.css";
import "./barberia.css";

export const metadata: Metadata = {
  title: "Agenda tu cita | Barbería 4’28 Querétaro",
  description: "Solicita tu cita de corte o barba en Barbería 4’28, Querétaro. Elige fecha y hora y confirma con la barbería por WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
