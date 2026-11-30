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

  return (
    <div className="page-content people-page">
      <PageHeading eyebrow="Comunidad" title="Personas y miembros" description="Un directorio útil, cuidando especialmente la privacidad de menores y contactos." action={<DemoBadge />} />
      <div className="people-summary-strip">
        <div><strong>{people.filter((person) => person.status === "active").length}</strong><span>Activos</span></div>
        <div><strong>87 %</strong><span>Asistencia media</span></div>
        <div><strong>1</strong><span>Perfil menor protegido</span></div>
        <div><strong>4</strong><span>Funciones representadas</span></div>
      </div>
      <section className="panel directory-panel">
        <div className="filter-toolbar">
          <label className="search-control"><Icon name="search" size={18} /><span className="sr-only">Buscar personas</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar nombre, rol o posición" /></label>
          <label className="filter-control"><Icon name="filter" size={17} /><span className="sr-only">Filtrar grupo</span><select value={position} onChange={(event) => setPosition(event.target.value)}><option value="all">Todos los grupos</option><option value="Piña">Piña</option><option value="Tronc">Tronc</option></select></label>
        </div>
        <div className="people-grid">
          {filtered.map((person) => (
            <button className="person-card" type="button" key={person.id} onClick={() => setSelected(person)}>
              <span className={`person-avatar${person.isMinor ? " person-avatar--minor" : ""}`}>{person.initials}</span>
              <span className="person-main"><strong>{person.name}</strong><small>{person.role}</small><span>{person.position} · {person.group}</span></span>
              <span className="person-status"><i className={person.status === "active" ? "active" : ""} />{person.status === "active" ? "Activo" : "Inactivo"}</span>
              <span className="person-attendance"><small>Asistencia</small><strong>{person.attendanceRate}%</strong><i><span style={{ width: `${person.attendanceRate}%` }} /></i></span>
              <Icon name="chevron-right" size={17} />
            </button>
          ))}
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
        <div className="drawer-header"><div className="person-drawer-identity"><span className={`person-avatar person-avatar--large${person.isMinor ? " person-avatar--minor" : ""}`}>{person.initials}</span><div><span className="eyebrow">Perfil de miembro · Demo</span><h2 id="person-title">{person.name}</h2><p>{person.role}</p></div></div><button className="icon-button" type="button" aria-label="Cerrar perfil" onClick={onClose}><Icon name="close" /></button></div>
        {person.isMinor && <div className="privacy-notice"><Icon name="lock" size={18} /><p><strong>Perfil de menor protegido.</strong> Los datos de contacto se limitan y el tutor controla el acceso.</p></div>}
        <div className="profile-stats"><div><strong>{person.attendanceRate}%</strong><span>Asistencia</span></div><div><strong>{person.position}</strong><span>Posición</span></div><div><strong>{person.joinedAt}</strong><span>Desde</span></div></div>
        <div className="profile-section"><h3>Contacto y disponibilidad</h3><div className="contact-line"><Icon name="mail" size={17} /><span>{person.email}</span></div><div className="contact-line"><Icon name="phone" size={17} /><span>{person.phone}</span></div><div className="contact-line"><Icon name="clock" size={17} /><span>{person.availability}</span></div></div>
        {person.guardian && <div className="profile-section"><h3>Tutor vinculado</h3><div className="guardian-card"><span className="guardian-icon"><Icon name="shield" size={19} /></span><div><strong>{person.guardian}</strong><p>Acceso limitado al perfil y avisos del menor.</p></div></div></div>}
        <div className="profile-section"><h3>Asistencia reciente</h3><div className="attendance-history">{[true, true, false, true, true].map((present, index) => <span className={present ? "present" : "absent"} key={index}>{present ? <Icon name="check" size={14} /> : "—"}<small>{["06/12", "29/11", "22/11", "16/11", "09/11"][index]}</small></span>)}</div></div>
      </section>
    </div>
  );
}
