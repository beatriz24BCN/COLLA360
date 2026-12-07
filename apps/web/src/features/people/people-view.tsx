"use client";

import { useMemo, useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import { useDialog } from "@/lib/use-dialog";
import type { PersonProfile } from "@/types/domain";
import { useI18n } from "@/lib/i18n";

export function PeopleView({ people }: { people: PersonProfile[] }) {
  const { locale, t, content } = useI18n();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [selected, setSelected] = useState<PersonProfile | null>(null);
  const filtered = useMemo(() => {
    const normalized = query.toLocaleLowerCase().trim();
    return people.filter(
      (person) =>
        (group === "all" || person.group === group || (group === "Pinya" && person.group === "Piña")) &&
        (!normalized || `${person.name} ${person.role} ${person.position}`.toLocaleLowerCase().includes(normalized)),
    );
  }, [people, group, query]);
  const activePeople = people.filter((person) => person.status === "active").length;
  const averageAttendance = Math.round(
    people.reduce((total, person) => total + person.attendanceRate, 0) / Math.max(people.length, 1),
  );
  const minorProfiles = people.filter((person) => person.isMinor).length;
  const roles = new Set(people.map((person) => person.role)).size;

  return (
    <div className="page-content people-page">
      <PageHeading eyebrow={locale === "ca" ? "Comunitat" : "Comunidad"} title={t("peopleTitle")} description={t("peopleDescription")} action={<DemoBadge />} />
      <div className="people-summary-strip">
        <div><strong>{activePeople}</strong><span>{t("activeData")}</span></div>
        <div><strong>{averageAttendance} %</strong><span>{t("averageDemo")}</span></div>
        <div><strong>{minorProfiles}</strong><span>{t("minorProfiles")}</span></div>
        <div><strong>{roles}</strong><span>{t("rolesDemo")}</span></div>
      </div>
      <section className="panel directory-panel">
        <div className="filter-toolbar">
          <label className="search-control search-control--people"><Icon name="search" size={18} /><span className="sr-only">{locale === "ca" ? "Cercar persones" : "Buscar personas"}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("searchPerson")} /></label>
          <div className="people-group-filters" role="group" aria-label={locale === "ca" ? "Grup casteller" : "Grupo casteller"}>
            {["all", "Pinya", "Tronc", "Canalla"].map((value) => (
              <button
                type="button"
                className={group === value ? "is-active" : ""}
                aria-pressed={group === value}
                key={value}
                onClick={() => setGroup(value)}
              >
                {value === "all" ? (locale === "ca" ? "Totes" : "Todas") : value === "Pinya" ? (locale === "ca" ? "Pinya" : "Piña") : value}
                <span>{people.filter((person) => value === "all" || person.group === value || (value === "Pinya" && person.group === "Piña")).length}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="directory-result-count" role="status">{filtered.length} {filtered.length === 1 ? (locale === "ca" ? "persona trobada" : "persona encontrada") : (locale === "ca" ? "persones trobades" : "personas encontradas")}</p>
        <div className="people-grid">
          {filtered.map((person) => (
            <button className="person-card" type="button" key={person.id} onClick={() => setSelected(person)} aria-label={`${locale === "ca" ? "Veure perfil de" : "Ver perfil de"} ${person.name}`}>
              <span className={`person-avatar${person.isMinor ? " person-avatar--minor" : ""}`}>{person.initials}</span>
              <span className="person-main"><strong>{person.name}</strong><small>{content(person.role)}</small><span>{person.position} · {content(person.group)}</span></span>
              <span className="person-status"><i className={person.status === "active" ? "active" : ""} />{person.status === "active" ? t("active") : t("inactive")}</span>
              <span className="person-attendance"><small>{locale === "ca" ? "Assistència" : "Asistencia"}</small><strong>{person.attendanceRate}%</strong><i><span style={{ width: `${person.attendanceRate}%` }} /></i></span>
              <Icon name="chevron-right" size={17} />
            </button>
          ))}
          {!filtered.length && (
            <div className="empty-search">
              <Icon name="search" size={26} />
              <h2>{t("noMatches")}</h2>
              <p>{t("trySearch")}</p>
            </div>
          )}
        </div>
      </section>
      {selected && <PersonDrawer person={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function PersonDrawer({ person, onClose }: { person: PersonProfile; onClose: () => void }) {
  const { locale, t, content } = useI18n();
  const dialogRef = useDialog<HTMLElement>(onClose);
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section ref={dialogRef} className="drawer person-drawer" role="dialog" aria-modal="true" aria-labelledby="person-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-header"><div className="person-drawer-identity"><span className={`person-avatar person-avatar--large${person.isMinor ? " person-avatar--minor" : ""}`}>{person.initials}</span><div><span className="eyebrow">{locale === "ca" ? "Fitxa de demostració" : "Ficha de demostración"}</span><h2 id="person-title">{person.name}</h2><p>{content(person.role)} · {locale === "ca" ? "dades fictícies" : "datos ficticios"}</p></div></div><button className="icon-button" type="button" aria-label={locale === "ca" ? "Tancar perfil" : "Cerrar perfil"} onClick={onClose}><Icon name="close" /></button></div>
        <div className="privacy-notice"><Icon name="lock" size={18} /><p><strong>{locale === "ca" ? "Sense autorització real." : "Sin autorización real."}</strong> {locale === "ca" ? "Aquesta fitxa no concedeix accés a una persona ni valida permisos. Les dades visibles són de demostració." : "Esta ficha no concede acceso a una persona ni valida permisos. Los datos visibles son de demostración."}</p></div>
        {person.isMinor && <p className="field-help"><Icon name="shield" size={14} /> Ejemplo de perfil sensible: cualquier acceso real debería basarse en permisos definidos.</p>}
        <div className="profile-stats"><div><strong>{person.attendanceRate}%</strong><span>{locale === "ca" ? "Resposta/assistència demo" : "Respuesta/asistencia demo"}</span></div><div><strong>{person.position}</strong><span>{locale === "ca" ? "Posició" : "Posición"}</span></div><div><strong>{person.joinedAt}</strong><span>{locale === "ca" ? "Des de" : "Desde"}</span></div></div>
        <div className="profile-section"><h3>{t("contactInfo")}</h3><p className="field-help">{locale === "ca" ? "Nivell d’accés il·lustratiu: el contacte real requerirà permisos aprovats." : "Nivel de acceso ilustrativo: el contacto real requerirá permisos aprobados."}</p><div className="contact-line"><Icon name="mail" size={17} /><span>{person.email}</span></div><div className="contact-line"><Icon name="phone" size={17} /><span>{content(person.phone)}</span></div><div className="contact-line"><Icon name="clock" size={17} /><span>{content(person.availability)}</span></div></div>
        {person.guardian && <div className="profile-section"><h3>Persona adulta de referencia</h3><div className="guardian-card"><span className="guardian-icon"><Icon name="shield" size={19} /></span><div><strong>{person.guardian}</strong><p>Nombre asociado en la ficha demo. No implica relación verificada ni autorización de acceso.</p></div></div></div>}
        <div className="profile-section"><h3>{t("recentAttendance")}</h3><div className="attendance-history">{[true, true, false, true, true].map((present, index) => <span className={present ? "present" : "absent"} key={index}>{present ? <Icon name="check" size={14} /> : "—"}<small>{["06/12", "29/11", "22/11", "16/11", "09/11"][index]}</small></span>)}</div></div>
      </section>
    </div>
  );
}
