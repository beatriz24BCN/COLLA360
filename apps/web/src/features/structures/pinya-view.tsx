"use client";

import { useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { PinyaPosition } from "@/types/domain";
import { useI18n } from "@/lib/i18n";

const structures: Record<string, PinyaPosition[]> = {
  "3 de 8": [
    { id: "38-1", x: 50, y: 10, role: "Agulla", member: "Pau Roca", initials: "PR" },
    { id: "38-2", x: 29, y: 34, role: "Contrafort", member: "Aina Soler", initials: "AS" },
    { id: "38-3", x: 50, y: 34, role: "Baix" },
    { id: "38-4", x: 71, y: 34, role: "Crossa", member: "Laia Costa", initials: "LC" },
    { id: "38-5", x: 16, y: 66, role: "Vents" },
    { id: "38-6", x: 39, y: 66, role: "Vents", member: "Núria Gil", initials: "NG" },
    { id: "38-7", x: 61, y: 66, role: "Vents", member: "Joan Martí", initials: "JM" },
    { id: "38-8", x: 84, y: 66, role: "Vents" },
  ],
  "4 de 8": [
    { id: "48-1", x: 50, y: 10, role: "Agulla", member: "Pau Roca", initials: "PR" },
    { id: "48-2", x: 38, y: 29, role: "Dosos", member: "Joan Martí", initials: "JM" },
    { id: "48-3", x: 62, y: 29, role: "Dosos" },
    { id: "48-4", x: 25, y: 50, role: "Contrafort", member: "Aina Soler", initials: "AS" },
    { id: "48-5", x: 42, y: 50, role: "Baix" },
    { id: "48-6", x: 58, y: 50, role: "Crossa", member: "Laia Costa", initials: "LC" },
    { id: "48-7", x: 75, y: 50, role: "Contrafort" },
    { id: "48-8", x: 17, y: 76, role: "Vents", member: "Núria Gil", initials: "NG" },
    { id: "48-9", x: 39, y: 76, role: "Vents" },
    { id: "48-10", x: 61, y: 76, role: "Vents" },
    { id: "48-11", x: 83, y: 76, role: "Vents" },
  ],
  "3 de 9 amb folre": [
    { id: "39-1", x: 50, y: 8, role: "Agulla", member: "Pau Roca", initials: "PR" },
    { id: "39-2", x: 50, y: 25, role: "Baix" },
    { id: "39-3", x: 32, y: 38, role: "Contrafort", member: "Aina Soler", initials: "AS" },
    { id: "39-4", x: 68, y: 38, role: "Crossa", member: "Laia Costa", initials: "LC" },
    { id: "39-5", x: 20, y: 58, role: "Folre", member: "Joan Martí", initials: "JM" },
    { id: "39-6", x: 40, y: 58, role: "Folre" },
    { id: "39-7", x: 60, y: 58, role: "Folre", member: "Núria Gil", initials: "NG" },
    { id: "39-8", x: 80, y: 58, role: "Folre" },
    { id: "39-9", x: 28, y: 81, role: "Vents" },
    { id: "39-10", x: 50, y: 81, role: "Vents" },
    { id: "39-11", x: 72, y: 81, role: "Vents" },
  ],
};

const assignablePeople = [
  { name: "Aina Soler", initials: "AS", role: "Baix" },
  { name: "Joan Martí", initials: "JM", role: "Segon" },
  { name: "Laia Costa", initials: "LC", role: "Crossa" },
  { name: "Núria Gil", initials: "NG", role: "Vents" },
  { name: "Pau Roca", initials: "PR", role: "Contrafort" },
  { name: "Biel Font", initials: "BF", role: "Canalla" },
];

type StructureZone = "pinya" | "tronc" | "canalla";

function positionZone(position: PinyaPosition): Exclude<StructureZone, "canalla"> {
  return position.role === "Agulla" || position.role === "Dosos" ? "tronc" : "pinya";
}

export function PinyaView({ positions }: { positions: PinyaPosition[] }) {
  const { locale, t } = useI18n();
  const [structure, setStructure] = useState("3 de 8");
  const [zone, setZone] = useState<StructureZone>("pinya");
  const [assignments, setAssignments] = useState<Record<string, PinyaPosition>>(Object.fromEntries(positions.map((position) => [position.id, position])));
  const [selectedId, setSelectedId] = useState(
    structures["3 de 8"].find((position) => positionZone(position) === "pinya")?.id ?? "",
  );
  const [assigning, setAssigning] = useState(false);
  const [candidate, setCandidate] = useState("");
  const [personQuery, setPersonQuery] = useState("");
  const [localNotice, setLocalNotice] = useState("");
  const structurePositions = structures[structure];
  const activePositions =
    zone === "canalla"
      ? []
      : structurePositions.filter((position) => positionZone(position) === zone);
  const occupied = activePositions.filter((position) => (assignments[position.id] ?? position).member).length;
  const selected = activePositions.find((position) => position.id === selectedId);
  const selectedPosition = selected ? assignments[selected.id] ?? selected : null;
  const selectedIndex = selected ? activePositions.findIndex((position) => position.id === selected.id) + 1 : 0;
  const matchingPeople = assignablePeople.filter((person) =>
    person.name.toLocaleLowerCase().includes(personQuery.trim().toLocaleLowerCase()),
  );

  function locatePerson(name: string) {
    if (name === "Biel Font") {
      setZone("canalla");
      setLocalNotice(locale === "ca" ? "Biel Font apareix a Canalla. La distribució de posicions segueix pendent." : "Biel Font aparece en Canalla. La distribución de posiciones sigue pendiente.");
      return;
    }
    const located = structurePositions.find((basePosition) => (assignments[basePosition.id] ?? basePosition).member === name);
    if (!located) {
      setLocalNotice(`${name} no aparece en esta estructura demo.`);
      return;
    }
    setZone(positionZone(located));
    setSelectedId(located.id);
    setAssigning(false);
    setLocalNotice(locale === "ca" ? `${name} està localitzada a l’estructura.` : `${name} está localizada en la estructura.`);
  }

  function changeStructure(nextStructure: string) {
    setStructure(nextStructure);
    const firstPosition =
      zone === "canalla"
        ? undefined
        : structures[nextStructure].find((position) => positionZone(position) === zone);
    setSelectedId(firstPosition?.id ?? "");
    setAssigning(false);
    setLocalNotice("");
  }

  function changeZone(nextZone: StructureZone) {
    setZone(nextZone);
    const firstPosition =
      nextZone === "canalla"
        ? undefined
        : structurePositions.find((position) => positionZone(position) === nextZone);
    setSelectedId(firstPosition?.id ?? "");
    setAssigning(false);
    setLocalNotice("");
  }

  function saveAssignment() {
    if (!selectedPosition) return;
    const person = assignablePeople.find((item) => item.name === candidate);
    setAssignments((current) => ({
      ...current,
      [selectedPosition.id]: {
        ...selectedPosition,
        member: person?.name,
        initials: person?.initials,
      },
    }));
    setAssigning(false);
    setLocalNotice(person
      ? locale === "ca" ? `${person.name} queda assignada només en aquesta demo local.` : `${person.name} queda asignada solo en esta demo local.`
      : locale === "ca" ? "La posició queda lliure només en aquesta demo local." : "La posición queda libre solo en esta demo local.");
  }

  return (
    <div className="page-content pinya-page">
      <PageHeading eyebrow={locale === "ca" ? "Organització castellera" : "Organización castellera"} title={t("pinyaTitle")} description={t("pinyaDescription")} action={<DemoBadge />} />
      <section className="pinya-person-search panel" aria-label={locale === "ca" ? "Localitzar una persona" : "Localizar una persona"}>
        <div><Icon name="search" size={18} /><label htmlFor="pinya-person-search" className="sr-only">{locale === "ca" ? "Cercar persona a l’estructura" : "Buscar persona en la estructura"}</label><input id="pinya-person-search" value={personQuery} onChange={(event) => setPersonQuery(event.target.value)} placeholder={t("findPerson")} /></div>
        {personQuery.trim() && (
          <div className="pinya-search-results">
            {matchingPeople.length ? matchingPeople.map((person) => (
              <button type="button" key={person.name} onClick={() => locatePerson(person.name)}>
                <span className="avatar">{person.initials}</span>
                <span><strong>{person.name}</strong><small>{person.role}</small></span>
                <Icon name="chevron-right" size={15} />
              </button>
            )) : <p>{locale === "ca" ? "No hi ha coincidències entre les persones assignables de la demo." : "No hay coincidencias entre las personas asignables de la demo."}</p>}
          </div>
        )}
      </section>
      <div className="castell-zone-tabs" role="group" aria-label={t("zoneStructure")}>
        {(["pinya", "tronc", "canalla"] as StructureZone[]).map((item) => (
          <button
            type="button"
            className={zone === item ? "is-active" : ""}
            aria-pressed={zone === item}
            key={item}
            onClick={() => changeZone(item)}
          >
            {item.toUpperCase()}
            <span>{item === "pinya" ? locale === "ca" ? "Base" : "Base" : item === "tronc" ? (locale === "ca" ? "Estructura" : "Estructura") : (locale === "ca" ? "Preparat" : "Preparado")}</span>
          </button>
        ))}
      </div>
      <div className="pinya-workspace">
        <section className="panel pinya-board">
          <div className="pinya-board-heading"><div><p className="panel-eyebrow">{locale === "ca" ? "Estructura activa" : "Estructura activa"} · {zone}</p><select value={structure} onChange={(event) => changeStructure(event.target.value)} aria-label={locale === "ca" ? "Estructura" : "Estructura"} disabled={zone === "canalla"}><option>3 de 8</option><option>4 de 8</option><option>3 de 9 amb folre</option></select></div><span>{zone === "canalla" ? (locale === "ca" ? "Integració visual pendent" : "Integración visual pendiente") : `${occupied} de ${activePositions.length} ${locale === "ca" ? "posicions amb nom demo" : "posiciones con nombre demo"}`}</span></div>
          <div className="pinya-canvas" aria-label={`Representación visual de ${zone} en ${structure}`}>
            <div className="pinya-rings"><i /><i /><i /></div>
            {zone === "canalla" ? (
              <div className="canalla-placeholder">
                <Icon name="people" size={28} />
                <strong>{locale === "ca" ? "Canalla, preparat sense regles inventades" : "Canalla, preparado sin reglas inventadas"}</strong>
                <span>{locale === "ca" ? "Consulta les persones disponibles a la llista i al panell." : "Consulta las personas disponibles en la lista y en el panel."}</span>
              </div>
            ) : activePositions.map((basePosition) => {
              const position = assignments[basePosition.id] ?? basePosition;
              const positionZoneName = positionZone(position);
              return <button style={{ left: `${position.x}%`, top: `${position.y}%` }} className={`pinya-position pinya-position--${positionZoneName}${position.member ? " is-occupied" : " is-free"}${selectedPosition?.id === position.id ? " is-selected" : ""}`} key={position.id} type="button" onClick={() => { setSelectedId(position.id); setAssigning(false); setLocalNotice(""); }} aria-pressed={selectedPosition?.id === position.id} aria-label={`${position.role}: ${position.member ?? (locale === "ca" ? "posició lliure" : "posición libre")}, zona ${positionZoneName}`}><span>{position.member ? position.initials : <Icon name="plus" size={16} />}</span><small>{position.role}</small></button>;
            })}
            {zone !== "canalla" && <div className="pinya-center-label"><Icon name="pinya" size={18} /><span>{zone === "pinya" ? (locale === "ca" ? "Pinya base" : "Piña base") : "Tronc"}</span></div>}
          </div>
          <div className="pinya-legend"><span><i className="zone-tronc" />Tronc</span><span><i className="zone-pinya" />{locale === "ca" ? "Pinya" : "Piña"}</span><span><i />{locale === "ca" ? "Posició lliure" : "Posición libre"}</span><span><i className="selected" />{locale === "ca" ? "Selecció" : "Selección"}</span></div>
          <p className="settings-local-note">{locale === "ca" ? "Vista demo: els criteris tècnics, menors i assignacions no estan aprovats." : "Vista demo: los criterios técnicos, menores y asignaciones no están aprobados."}</p>
          <div className="history-block">
            <h3>{zone === "canalla" ? (locale === "ca" ? "Persones de Canalla" : "Personas de Canalla") : (locale === "ca" ? "Seleccionar des de la llista" : "Seleccionar desde la lista")}</h3>
            <div className="capability-list">
              {zone === "canalla" ? (
                <button className="capability-item" type="button" onClick={() => setLocalNotice(locale === "ca" ? "Biel Font està disponible només com a perfil de Canalla a la demo." : "Biel Font está disponible solo como perfil de Canalla en la demo.")}>
                  <span>01</span><strong>Canalla · Biel Font</strong><Icon name="chevron-right" size={17} />
                </button>
              ) : activePositions.map((basePosition, index) => {
                const position = assignments[basePosition.id] ?? basePosition;
                return (
                  <button className="capability-item" type="button" key={position.id} onClick={() => { setSelectedId(position.id); setAssigning(false); setLocalNotice(""); }} aria-pressed={selectedPosition?.id === position.id}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{position.role} · {position.member ?? (locale === "ca" ? "Lliure" : "Libre")}</strong>
                    <Icon name="chevron-right" size={17} />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
        <aside className="panel pinya-detail">
          {zone === "canalla" ? (
            <>
              <p className="panel-eyebrow">{locale === "ca" ? "Canalla · integració pendent" : "Canalla · integración pendiente"}</p>
              <span className="person-avatar person-avatar--large">BF</span>
              <h2>Biel Font</h2>
              <strong>{locale === "ca" ? "Perfil de demostració" : "Perfil de demostración"}</strong>
              <p>{locale === "ca" ? "Canalla està preparada com a categoria reconeixible. La relació amb posicions i regles tècniques s’ha d’aprovar abans de representar una estructura." : "Canalla está preparada como categoría reconocible. La relación con posiciones y reglas técnicas debe aprobarse antes de representar una estructura."}</p>
              {localNotice && <p className="form-success" role="status">{localNotice}</p>}
              <p className="settings-local-note">{locale === "ca" ? "No hi ha autorització legal ni assignació tècnica derivada d’aquesta vista." : "No existe autorización legal ni asignación técnica derivada de esta vista."}</p>
            </>
          ) : selectedPosition ? (
            <>
              <p className="panel-eyebrow">{locale === "ca" ? "Posició seleccionada" : "Posición seleccionada"} · {selectedIndex} {locale === "ca" ? "de" : "de"} {activePositions.length}</p>
              <span className={`person-avatar person-avatar--large${selectedPosition.member ? "" : " person-avatar--empty"}`}>{selectedPosition.initials ?? <Icon name="plus" size={22} />}</span>
              <h2>{selectedPosition.role}</h2>
              <strong>{selectedPosition.member ?? (locale === "ca" ? "Posició disponible" : "Posición disponible")}</strong>
              <p>{selectedPosition.member ? (locale === "ca" ? `${selectedPosition.member} apareix a la posició ${selectedIndex} de ${activePositions.length} en aquesta proposta demo.` : `${selectedPosition.member} aparece en la posición ${selectedIndex} de ${activePositions.length} en esta propuesta demo.`) : (locale === "ca" ? `La posició ${selectedIndex} encara no té una persona assignada en aquesta proposta demo.` : `La posición ${selectedIndex} todavía no tiene una persona asignada en esta propuesta demo.`)}</p>
              <dl className="detail-list compact-list">
                <div><dt>{locale === "ca" ? "Zona" : "Zona"}</dt><dd>{zone}</dd></div>
                <div><dt>{locale === "ca" ? "Estructura" : "Estructura"}</dt><dd>{structure}</dd></div>
                <div><dt>{locale === "ca" ? "Ordre" : "Orden"}</dt><dd>{selectedIndex} {locale === "ca" ? "de" : "de"} {activePositions.length}</dd></div>
                <div><dt>{locale === "ca" ? "Estat demo" : "Estado demo"}</dt><dd>{selectedPosition.member ? (locale === "ca" ? "Ocupada" : "Ocupada") : (locale === "ca" ? "Lliure" : "Libre")}</dd></div>
                <div><dt>{locale === "ca" ? "Funció" : "Función"}</dt><dd>{selectedPosition.role}</dd></div>
              </dl>
              {localNotice && <p className="form-success" role="status">{localNotice}</p>}
              {assigning ? (
                <div className="assignment-editor">
                  <label htmlFor="pinya-person">{locale === "ca" ? "Persona per a aquesta proposta local" : "Persona para esta propuesta local"}</label>
                  <select id="pinya-person" value={candidate} onChange={(event) => setCandidate(event.target.value)}>
                    <option value="">{locale === "ca" ? "Deixar posició lliure" : "Dejar posición libre"}</option>
                    {assignablePeople.filter((person) => person.name !== "Biel Font").map((person) => <option value={person.name} key={person.name}>{person.name} · {person.role}</option>)}
                  </select>
                  <div>
                    <button className="button button--secondary" type="button" onClick={() => setAssigning(false)}>{t("cancel")}</button>
                    <button className="button button--primary" type="button" onClick={saveAssignment}>{locale === "ca" ? "Desar a la demo" : "Guardar en demo"}</button>
                  </div>
                </div>
              ) : (
                <button className="button button--primary" type="button" onClick={() => { setCandidate(selectedPosition.member ?? ""); setAssigning(true); }}>
                  {selectedPosition.member ? (locale === "ca" ? "Canviar assignació demo" : "Cambiar asignación demo") : (locale === "ca" ? "Assignar persona demo" : "Asignar persona demo")}
                </button>
              )}
              <p className="settings-local-note">{locale === "ca" ? "La selecció no valida tècnicament ni personalment l’estructura i es perd en recarregar." : "La selección no valida técnica ni personalmente la estructura y se pierde al recargar."}</p>
            </>
          ) : (
            <div className="empty-search"><Icon name="pinya" size={26} /><h2>{t("selectPosition")}</h2></div>
          )}
        </aside>
      </div>
    </div>
  );
}
