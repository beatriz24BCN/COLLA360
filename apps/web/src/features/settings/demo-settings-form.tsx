"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/icon";

type FormErrors = {
  collaName?: string;
};

export function DemoSettingsForm() {
  const [collaName, setCollaName] = useState("Colla Blaugrana");
  const [errors, setErrors] = useState<FormErrors>({});
  const [saved, setSaved] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = collaName.trim();

    if (trimmedName.length < 3) {
      setErrors({ collaName: "Escribe al menos 3 caracteres." });
      setSaved(false);
      return;
    }

    setErrors({});
    setSaved(true);
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <div className="form-heading">
        <div>
          <h2>Perfil visual de la colla</h2>
          <p>Ejemplo local de formulario. Los cambios no se envían ni se guardan.</p>
        </div>
        <span className="demo-only-label">Sólo demo</span>
      </div>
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
          <p className="field-error" id="colla-name-error">
            <Icon name="close" size={14} />
            {errors.collaName}
          </p>
        ) : (
          <p className="field-help" id="colla-name-help">
            Este nombre identifica el espacio de trabajo.
          </p>
        )}
      </div>
      <div className="field-group">
        <label htmlFor="colla-language">Idioma de la interfaz</label>
        <select id="colla-language" name="language" defaultValue="ca">
          <option value="ca">Català</option>
          <option value="es">Español</option>
        </select>
      </div>
      <div className="form-actions">
        <button className="button button--primary" type="submit">
          Validar formulario
        </button>
        {saved && (
          <span className="form-success" role="status">
            <Icon name="check" size={16} />
            Validación correcta. No se han guardado datos.
          </span>
        )}
      </div>
    </form>
  );
}
