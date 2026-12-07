"use client";

import { useI18n } from "@/lib/i18n";

export default function ModuleLoading() {
  const { locale } = useI18n();
  return (
    <div className="page-content module-loading" aria-label={locale === "ca" ? "Carregant mòdul" : "Cargando módulo"} role="status">
      <span className="skeleton skeleton--eyebrow" />
      <span className="skeleton skeleton--title" />
      <span className="skeleton skeleton--copy" />
      <div className="skeleton skeleton--panel" />
    </div>
  );
}
