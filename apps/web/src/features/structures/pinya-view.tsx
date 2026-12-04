"use client";

import { useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { PinyaPosition } from "@/types/domain";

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
];

export function PinyaView({ positions }: { positions: PinyaPosition[] }) {
  const [structure, setStructure] = useState("3 de 8");
  const [assignments, setAssignments] = useState<Record<string, PinyaPosition>>(Object.fromEntries(positions.map((position) => [position.id, position])));
  const [selectedId, setSelectedId] = useState(structures["3 de 8"][0].id);
  const [assigning, setAssigning] = useState(false);
  const [candidate, setCandidate] = useState("");
  const [localNotice, setLocalNotice] = useState("");
  const activePositions = structures[structure];
  const occupied = activePositions.filter((position) => (assignments[position.id] ?? position).member).length;
  const selected = activePositions.find((position) => position.id === selectedId);
  const selectedPosition = selected ? assignments[selected.id] ?? selected : null;
  const selectedIndex = selected ? activePositions.findIndex((position) => position.id === selected.id) + 1 : 0;

  function changeStructure(nextStructure: string) {
    setStructure(nextStructure);
    setSelectedId(structures[nextStructure][0].id);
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
    setLocalNotice(person ? `${person.name} queda asignada solo en esta demo local.` : "La posición queda libre solo en esta demo local.");
  }

  return (
    <div className="page-content pinya-page">
      <PageHeading eyebrow="Organización castellera" title="Diseño de piñas" description="Una lectura visual de posiciones, funciones y personas, preparada para móvil." action={<DemoBadge />} />
      <div className="pinya-workspace">
        <section className="panel pinya-board">
          <div className="pinya-board-heading"><div><p className="panel-eyebrow">Estructura activa</p><select value={structure} onChange={(event) => changeStructure(event.target.value)} aria-label="Estructura"><option>3 de 8</option><option>4 de 8</option><option>3 de 9 amb folre</option></select></div><span>{occupied} de {activePositions.length} posiciones con nombre demo</span></div>
          <div className="pinya-canvas" aria-label={`Representación visual de piña ${structure}`}>
            <div className="pinya-rings"><i /><i /><i /></div>
            {activePositions.map((basePosition) => {
              const position = assignments[basePosition.id] ?? basePosition;
              return <button style={{ left: `${position.x}%`, top: `${position.y}%` }} className={`pinya-position${position.member ? " is-occupied" : " is-free"}${selectedPosition?.id === position.id ? " is-selected" : ""}`} key={position.id} type="button" onClick={() => { setSelectedId(position.id); setAssigning(false); setLocalNotice(""); }} aria-pressed={selectedPosition?.id === position.id} aria-label={`${position.role}: ${position.member ?? "posición libre"}`}><span>{position.member ? position.initials : <Icon name="plus" size={16} />}</span><small>{position.role}</small></button>;
            })}
            <div className="pinya-center-label"><Icon name="pinya" size={18} /><span>Piña base</span></div>
          </div>
          <div className="pinya-legend"><span><i className="occupied" />Posición ocupada</span><span><i />Posición libre</span><span><i className="selected" />Selección</span></div>
          <div className="history-block">
            <h3>Seleccionar desde la lista</h3>
            <div className="capability-list">
              {activePositions.map((basePosition, index) => {
                const position = assignments[basePosition.id] ?? basePosition;
                return (
                  <button className="capability-item" type="button" key={position.id} onClick={() => { setSelectedId(position.id); setAssigning(false); setLocalNotice(""); }} aria-pressed={selectedPosition?.id === position.id}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{position.role} · {position.member ?? "Libre"}</strong>
                    <Icon name="chevron-right" size={17} />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
        <aside className="panel pinya-detail">
          {selectedPosition ? <><p className="panel-eyebrow">Posición seleccionada · {selectedIndex} de {activePositions.length}</p><span className={`person-avatar person-avatar--large${selectedPosition.member ? "" : " person-avatar--empty"}`}>{selectedPosition.initials ?? <Icon name="plus" size={22} />}</span><h2>{selectedPosition.role}</h2><strong>{selectedPosition.member ?? "Posición disponible"}</strong><p>{selectedPosition.member ? `${selectedPosition.member} aparece en la posición ${selectedIndex} de ${activePositions.length} en esta propuesta demo.` : `La posición ${selectedIndex} todavía no tiene una persona asignada en esta propuesta demo.`}</p><dl className="detail-list compact-list"><div><dt>Estructura</dt><dd>{structure}</dd></div><div><dt>Orden</dt><dd>{selectedIndex} de {activePositions.length}</dd></div><div><dt>Estado demo</dt><dd>{selectedPosition.member ? "Ocupada" : "Libre"}</dd></div><div><dt>Función</dt><dd>{selectedPosition.role}</dd></div></dl>{localNotice && <p className="form-success" role="status">{localNotice}</p>}{assigning ? <div className="assignment-editor"><label htmlFor="pinya-person">Persona para esta propuesta local</label><select id="pinya-person" value={candidate} onChange={(event) => setCandidate(event.target.value)}><option value="">Dejar posición libre</option>{assignablePeople.map((person) => <option value={person.name} key={person.name}>{person.name} · {person.role}</option>)}</select><div><button className="button button--secondary" type="button" onClick={() => setAssigning(false)}>Cancelar</button><button className="button button--primary" type="button" onClick={saveAssignment}>Guardar en demo</button></div></div> : <button className="button button--primary" type="button" onClick={() => { setCandidate(selectedPosition.member ?? ""); setAssigning(true); }}>{selectedPosition.member ? "Cambiar asignación demo" : "Asignar persona demo"}</button>}<p className="settings-local-note">La selección no valida técnica ni personalmente la estructura y se pierde al recargar.</p></> : <div className="empty-search"><Icon name="pinya" size={26} /><h2>Selecciona una posición</h2></div>}
        </aside>
      </div>
    </div>
  );
}
