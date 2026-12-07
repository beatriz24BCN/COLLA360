import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { LocalizedRootText } from "@/components/layout/localized-root-text";
import { LanguageProvider } from "@/lib/i18n";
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
        <LanguageProvider>
          <a className="skip-link" href="#main-content">
            <LocalizedRootText />
          </a>
          <AppShell>{children}</AppShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
