"use client";

import { useMemo, useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import { useDialog } from "@/lib/use-dialog";
import type { PersonProfile } from "@/types/domain";

export function PeopleView({ people }: { people: PersonProfile[] }) {
  const [query, setQuery] = useState("");
  const [position, setPosition] = useState("all");
  const [selected, setSelected] = useState<PersonProfile | null>(null);
  const filtered = useMemo(() => {
    const normalized = query.toLocaleLowerCase().trim();
    return people.filter(
      (person) =>
        (position === "all" || person.group === position) &&
        (!normalized || `${person.name} ${person.role} ${person.position}`.toLocaleLowerCase().includes(normalized)),
    );
  }, [people, position, query]);
  const activePeople = people.filter((person) => person.status === "active").length;
  const averageAttendance = Math.round(
    people.reduce((total, person) => total + person.attendanceRate, 0) / Math.max(people.length, 1),
  );
  const minorProfiles = people.filter((person) => person.isMinor).length;
  const roles = new Set(people.map((person) => person.role)).size;

  return (
    <div className="page-content people-page">
      <PageHeading eyebrow="Comunidad" title="Personas y miembros" description="Un directorio de demostración con perfiles básicos y detalles solo para esta sesión." action={<DemoBadge />} />
      <div className="people-summary-strip">
        <div><strong>{activePeople}</strong><span>Activos en datos demo</span></div>
        <div><strong>{averageAttendance} %</strong><span>Asistencia media demo</span></div>
        <div><strong>{minorProfiles}</strong><span>Perfiles de menor ficticios</span></div>
        <div><strong>{roles}</strong><span>Roles representados en la demo</span></div>
      </div>
      <section className="panel directory-panel">
        <div className="filter-toolbar">
          <label className="search-control"><Icon name="search" size={18} /><span className="sr-only">Buscar personas</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar nombre, rol o posición" /></label>
          <label className="filter-control"><Icon name="filter" size={17} /><span className="sr-only">Filtrar grupo</span><select value={position} onChange={(event) => setPosition(event.target.value)}><option value="all">Todos los grupos</option><option value="Piña">Piña</option><option value="Tronc">Tronc</option></select></label>
        </div>
        <div className="people-grid">
          {filtered.map((person) => (
            <button className="person-card" type="button" key={person.id} onClick={() => setSelected(person)} aria-label={`Ver perfil de ${person.name}`}>
              <span className={`person-avatar${person.isMinor ? " person-avatar--minor" : ""}`}>{person.initials}</span>
              <span className="person-main"><strong>{person.name}</strong><small>{person.role}</small><span>{person.position} · {person.group}</span></span>
              <span className="person-status"><i className={person.status === "active" ? "active" : ""} />{person.status === "active" ? "Activo" : "Inactivo"}</span>
              <span className="person-attendance"><small>Asistencia</small><strong>{person.attendanceRate}%</strong><i><span style={{ width: `${person.attendanceRate}%` }} /></i></span>
              <Icon name="chevron-right" size={17} />
            </button>
          ))}
          {!filtered.length && (
            <div className="empty-search">
              <Icon name="search" size={26} />
              <h2>No hay coincidencias</h2>
              <p>Prueba otro nombre, rol o grupo.</p>
            </div>
          )}
        </div>
      </section>
      {selected && <PersonDrawer person={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function PersonDrawer({ person, onClose }: { person: PersonProfile; onClose: () => void }) {
  const dialogRef = useDialog<HTMLElement>(onClose);
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section ref={dialogRef} className="drawer person-drawer" role="dialog" aria-modal="true" aria-labelledby="person-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-header"><div className="person-drawer-identity"><span className={`person-avatar person-avatar--large${person.isMinor ? " person-avatar--minor" : ""}`}>{person.initials}</span><div><span className="eyebrow">Ficha de demostración</span><h2 id="person-title">{person.name}</h2><p>{person.role} · datos ficticios</p></div></div><button className="icon-button" type="button" aria-label="Cerrar perfil" onClick={onClose}><Icon name="close" /></button></div>
        <div className="privacy-notice"><Icon name="lock" size={18} /><p><strong>Sin autorización real.</strong> Esta ficha no concede acceso a una persona ni valida permisos. Los datos visibles son de demostración.</p></div>
        {person.isMinor && <p className="field-help"><Icon name="shield" size={14} /> Ejemplo de perfil sensible: cualquier acceso real debería basarse en permisos definidos.</p>}
        <div className="profile-stats"><div><strong>{person.attendanceRate}%</strong><span>Asistencia</span></div><div><strong>{person.position}</strong><span>Posición</span></div><div><strong>{person.joinedAt}</strong><span>Desde</span></div></div>
        <div className="profile-section"><h3>Contacto y disponibilidad de demo</h3><div className="contact-line"><Icon name="mail" size={17} /><span>{person.email}</span></div><div className="contact-line"><Icon name="phone" size={17} /><span>{person.phone}</span></div><div className="contact-line"><Icon name="clock" size={17} /><span>{person.availability}</span></div></div>
        {person.guardian && <div className="profile-section"><h3>Persona adulta de referencia</h3><div className="guardian-card"><span className="guardian-icon"><Icon name="shield" size={19} /></span><div><strong>{person.guardian}</strong><p>Nombre asociado en la ficha demo. No implica relación verificada ni autorización de acceso.</p></div></div></div>}
        <div className="profile-section"><h3>Asistencia reciente</h3><div className="attendance-history">{[true, true, false, true, true].map((present, index) => <span className={present ? "present" : "absent"} key={index}>{present ? <Icon name="check" size={14} /> : "—"}<small>{["06/12", "29/11", "22/11", "16/11", "09/11"][index]}</small></span>)}</div></div>
      </section>
    </div>
  );
}
