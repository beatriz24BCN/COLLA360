"use client";

import { DemoSettingsForm } from "@/features/settings/demo-settings-form";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { ModuleDefinition } from "@/types/domain";
import { useI18n } from "@/lib/i18n";

export function ModuleView({ module }: { module: ModuleDefinition }) {
  const { locale, t } = useI18n();
  const localizedTitle = module.id === "configuracion" ? t("settingsTitle") : module.title;
  const localizedDescription =
    module.id === "configuracion"
      ? locale === "ca"
        ? "Compte, idioma, avisos, representació i ajuda en un espai personal."
        : module.description
      : module.description;
  return (
    <div className="page-content module-page">
      <PageHeading
        eyebrow={module.eyebrow}
        title={localizedTitle}
        description={localizedDescription}
        action={<DemoBadge />}
      />

      {module.id === "configuracion" ? (
        <div className="settings-layout">
          <DemoSettingsForm />
          <aside className="settings-note">
            <span className="module-icon">
              <Icon name="shield" size={22} />
            </span>
            <h2>{locale === "ca" ? "Preferències sense canviar l’administració" : "Preferencias sin cambiar la administración"}</h2>
            <p>
              {locale === "ca"
                ? "Aquesta pantalla separa preferències personals de l’administració de la colla. Els valors viuen únicament durant la sessió de demo: no es desen, no modifiquen permisos ni representen una autorització real sobre altres persones."
                : "Esta pantalla separa preferencias personales de la administración de la colla. Los valores viven únicamente durante la sesión de demo: no se guardan, no modifican permisos ni representan una autorización real sobre otras personas."}
            </p>
          </aside>
        </div>
      ) : (
        <section className="module-preview">
          <div className="module-preview-copy">
            <span className="module-icon">
              <Icon name={module.icon} size={28} />
            </span>
            <span className="demo-only-label">Módulo planificado</span>
            <h2>Un espacio pensado para {module.title.toLowerCase()}.</h2>
            <p>
              Esta ruta ya forma parte de la arquitectura de navegación. Su funcionalidad se
              incorporará por fases, sin mezclar datos reales con esta demostración.
            </p>
          </div>
          <div className="capability-list">
            {module.capabilities.map((capability, index) => (
              <div className="capability-item" key={capability}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{capability}</strong>
                <Icon name="check" size={17} />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="empty-state-panel" aria-label={locale === "ca" ? "Estat del contingut" : "Estado de contenido"}>
        <div className="empty-state-icon">
          <Icon name="file" size={25} />
        </div>
        <div>
          <h2>{locale === "ca" ? "Sense contingut de producció" : "Sin contenido de producción"}</h2>
          <p>
            {locale === "ca" ? "No es mostren dades fictícies com si fossin registres reals ni s’executen operacions sense backend." : "No se muestran datos ficticios como si fueran registros reales ni se ejecutan operaciones sin backend."}
          </p>
        </div>
      </section>
    </div>
  );
}
