import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "COLLA360 · Gestión castellera",
    template: "%s · COLLA360",
  },
  description:
    "Plataforma de demostración para la gestión integral de colles castelleres.",
  applicationName: "COLLA360",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#133b70",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <a className="skip-link" href="#main-content">
          Saltar al contenido
        </a>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
