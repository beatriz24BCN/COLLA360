import { DemoSettingsForm } from "@/features/settings/demo-settings-form";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { ModuleDefinition } from "@/types/domain";

export function ModuleView({ module }: { module: ModuleDefinition }) {
  return (
    <div className="page-content module-page">
      <PageHeading
        eyebrow={module.eyebrow}
        title={module.title}
        description={module.description}
        action={<DemoBadge />}
      />

      {module.id === "configuracion" ? (
        <div className="settings-layout">
          <DemoSettingsForm />
          <aside className="settings-note">
            <span className="module-icon">
              <Icon name="shield" size={22} />
            </span>
            <h2>Qué ocurre al cambiar estas opciones</h2>
            <p>
              Esta pantalla sirve para separar preferencias personales de opciones compartidas. Los
              valores viven únicamente durante la sesión de demo: no se guardan, no se sincronizan y
              no modifican permisos.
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

      <section className="empty-state-panel" aria-label="Estado de contenido">
        <div className="empty-state-icon">
          <Icon name="file" size={25} />
        </div>
        <div>
          <h2>Sin contenido de producción</h2>
          <p>
            No se muestran datos ficticios como si fueran registros reales ni se ejecutan
            operaciones sin backend.
          </p>
        </div>
      </section>
    </div>
  );
}
