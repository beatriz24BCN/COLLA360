"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/icon";
import { useI18n } from "@/lib/i18n";

type FormErrors = {
  displayName?: string;
};

export function DemoSettingsForm() {
  const { locale, setLocale, t } = useI18n();
  const [displayName, setDisplayName] = useState("Laura");
  const [importantNotifications, setImportantNotifications] = useState(true);
  const [representedPerson, setRepresentedPerson] = useState("none");
  const [errors, setErrors] = useState<FormErrors>({});
  const [saved, setSaved] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = displayName.trim();

    if (trimmedName.length < 3) {
      setErrors({ displayName: locale === "ca" ? "Escriu almenys 3 caràcters." : "Escribe al menos 3 caracteres." });
      setSaved(false);
      requestAnimationFrame(() => document.getElementById("display-name")?.focus());
      return;
    }

    setErrors({});
    setSaved(true);
  }

  function markChanged() {
    setSaved(false);
  }

  return (
    <form className="settings-form settings-form--personal" onSubmit={handleSubmit} noValidate>
      <div className="form-heading">
        <div>
          <h2>{t("personalPreferences")}</h2>
          <p>{locale === "ca" ? "Configuren la teva experiència en aquesta demo. No canvien permisos ni dades compartides de la colla." : "Configuran tu experiencia en esta demo. No cambian permisos ni datos compartidos de la colla."}</p>
        </div>
        <span className="demo-only-label">{t("demoOnly")}</span>
      </div>

      <section className="settings-account-card" aria-labelledby="account-title">
        <span className="avatar">LS</span>
        <div><h3 id="account-title">Laura Soler</h3><p>laura@demo.colla360.test</p><small>{locale === "ca" ? "Compte il·lustratiu · Sense sessió real" : "Cuenta ilustrativa · Sin sesión real"}</small></div>
        <Icon name="lock" size={18} />
      </section>

      <section className="profile-section" aria-labelledby="personal-settings-title">
        <h3 id="personal-settings-title">{locale === "ca" ? "Identitat i avisos" : "Identidad y avisos"}</h3>
        <div className="field-group">
          <label htmlFor="display-name">{t("displayName")}</label>
          <input
            id="display-name"
            name="displayName"
            type="text"
            value={displayName}
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={errors.displayName ? "display-name-error" : "display-name-help"}
            onChange={(event) => {
              setDisplayName(event.target.value);
              markChanged();
              if (errors.displayName) setErrors({});
            }}
          />
          {errors.displayName ? (
            <p className="field-error" id="display-name-error" role="alert"><Icon name="close" size={14} />{errors.displayName}</p>
          ) : (
            <p className="field-help" id="display-name-help">{locale === "ca" ? "Només modifica aquest formulari local." : "Solo modifica este formulario local."}</p>
          )}
        </div>
        <div className="field-group">
          <label htmlFor="preferred-language">{t("preferredLanguage")}</label>
          <select id="preferred-language" value={locale} onChange={(event) => { setLocale(event.target.value as "es" | "ca"); markChanged(); }}>
            <option value="ca">Català</option>
            <option value="es">Español</option>
          </select>
          <p className="field-help">{t("languageHelp")}</p>
        </div>
        <label className="toggle-row">
          <span><strong>{t("importantNotices")}</strong><small>{locale === "ca" ? "Canvis d’horari i cancel·lacions" : "Cambios de horario y cancelaciones"}</small></span>
          <input type="checkbox" checked={importantNotifications} onChange={(event) => { setImportantNotifications(event.target.checked); markChanged(); }} />
          <i aria-hidden="true" />
        </label>
      </section>

      <section className="profile-section" aria-labelledby="represented-title">
        <h3 id="represented-title">{t("representedPeople")}</h3>
        <p className="field-help">{locale === "ca" ? "Una representació real requerirà relació verificada, permís per objecte i control de l’abast." : "Una representación real requerirá relación verificada, permiso por objeto y control de alcance."}</p>
        <label htmlFor="represented-person">{locale === "ca" ? "Vista contextual de demostració" : "Vista contextual de demostración"}</label>
        <select id="represented-person" value={representedPerson} onChange={(event) => { setRepresentedPerson(event.target.value); markChanged(); }}>
          <option value="none">{locale === "ca" ? "Actuar com a Laura" : "Actuar como Laura"}</option>
          <option value="pau">Pau Roca · ejemplo tutor-menor</option>
          <option value="biel">Biel Font · ejemplo tutor-menor</option>
        </select>
        {representedPerson !== "none" && (
          <div className="representation-preview" role="status">
            <Icon name="shield" size={18} />
            <p><strong>{locale === "ca" ? "Vista de representació simulada." : "Vista de representación simulada."}</strong> {locale === "ca" ? "No concedeix accés ni modifica dades reals." : "No concede acceso ni modifica datos reales."}</p>
          </div>
        )}
      </section>

      <details className="settings-help">
        <summary><span><Icon name="shield" size={17} />{t("helpPrivacy")}</span><Icon name="chevron-right" size={16} /></summary>
        <p>{locale === "ca" ? "Aquesta demo no conté sessió, suport real ni tractament de dades personals. L’administració de la colla, rols i permisos queda fora d’aquestes preferències personals." : "Esta demo no contiene sesión, soporte real ni tratamiento de datos personales. La administración de la colla, roles y permisos quedará fuera de estas preferencias personales."}</p>
      </details>

      <div className="form-actions">
        <button className="button button--primary" type="submit">{locale === "ca" ? "Comprovar preferències locals" : "Comprobar preferencias locales"}</button>
        {saved && <span className="form-success" role="status"><Icon name="check" size={16} />{t("savedLocal")}</span>}
      </div>
    </form>
  );
}
