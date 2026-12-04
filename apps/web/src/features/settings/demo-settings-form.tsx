"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/icon";

type FormErrors = {
  collaName?: string;
};

export function DemoSettingsForm() {
  const [displayName, setDisplayName] = useState("Aina");
  const [collaName, setCollaName] = useState("Colla Blaugrana");
  const [importantNotifications, setImportantNotifications] = useState(true);
  const [errors, setErrors] = useState<FormErrors>({});
  const [saved, setSaved] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = collaName.trim();

    if (trimmedName.length < 3) {
      setErrors({ collaName: "Escribe al menos 3 caracteres." });
      setSaved(false);
      requestAnimationFrame(() => document.getElementById("colla-name")?.focus());
      return;
    }

    setErrors({});
    setSaved(true);
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <div className="form-heading">
        <div>
          <h2>Preferencias personales y de la colla</h2>
          <p>Los controles solo modifican el estado de esta pantalla. No envían datos, cambian permisos ni persisten al recargar.</p>
        </div>
        <span className="demo-only-label">Sólo demo</span>
      </div>
      <section className="profile-section" aria-labelledby="personal-settings-title">
        <h3 id="personal-settings-title">Preferencias personales</h3>
        <p className="field-help">Afectarían solo a tu experiencia, no a la configuración del resto de personas.</p>
        <div className="field-group">
          <label htmlFor="display-name">Nombre visible</label>
          <input id="display-name" name="displayName" type="text" value={displayName} onChange={(event) => { setDisplayName(event.target.value); setSaved(false); }} />
          <p className="field-help">Valor local de ejemplo; no actualiza un perfil real.</p>
        </div>
        <label className="toggle-row">
          <span><strong>Avisos importantes</strong><small>Preferencia personal local</small></span>
          <input type="checkbox" checked={importantNotifications} onChange={(event) => { setImportantNotifications(event.target.checked); setSaved(false); }} />
          <i aria-hidden="true" />
        </label>
      </section>
      <section className="profile-section" aria-labelledby="colla-settings-title">
        <h3 id="colla-settings-title">Preferencias de la colla</h3>
        <p className="field-help">Son opciones compartidas en el producto futuro; aquí no se aplican a ninguna colla real.</p>
        <div className="field-group">
          <label htmlFor="colla-name">Nombre de la colla</label>
          <input
            id="colla-name"
            name="collaName"
            type="text"
            value={collaName}
            aria-invalid={Boolean(errors.collaName)}
            aria-describedby={errors.collaName ? "colla-name-error" : "colla-name-help"}
            onChange={(event) => {
              setCollaName(event.target.value);
              setSaved(false);
              if (errors.collaName) setErrors({});
            }}
          />
          {errors.collaName ? (
            <p className="field-error" id="colla-name-error" role="alert">
              <Icon name="close" size={14} />
              {errors.collaName}
            </p>
          ) : (
            <p className="field-help" id="colla-name-help">
              Nombre ilustrativo del espacio, sin identidad organizativa real.
            </p>
          )}
        </div>
        <div className="field-group">
          <label htmlFor="colla-language">Idioma previsto para la colla</label>
          <select id="colla-language" name="language" defaultValue="ca" onChange={() => setSaved(false)}>
            <option value="ca">Català</option>
            <option value="es">Español</option>
          </select>
        </div>
      </section>
      <div className="form-actions">
        <button className="button button--primary" type="submit">
          Comprobar cambios locales
        </button>
        {saved && (
          <span className="form-success" role="status">
            <Icon name="check" size={16} />
            Comprobación local correcta. No se han guardado datos.
          </span>
        )}
      </div>
    </form>
  );
}
