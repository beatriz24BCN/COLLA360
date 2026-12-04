"use client";

import { useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";

const activities = [
  { id: "activity-1", date: "12 DIC", title: "Sopar de germanor", location: "Restaurant La Nansa", people: 42, capacity: 56, price: "18 €", status: "open", category: "Comida" },
  { id: "activity-2", date: "19 DIC", title: "Sortida de Nadal", location: "Vilanova i la Geltrú", people: 31, capacity: 45, price: "12 €", status: "open", category: "Excursión" },
  { id: "activity-3", date: "15 ENE", title: "Curs de primers auxilis", location: "Local social", people: 18, capacity: 24, price: "Gratuito", status: "open", category: "Formación" },
];

export function ActivitiesView() {
  const [joined, setJoined] = useState<string[]>([]);
  const heroJoined = joined.includes(activities[0].id);
  return (
    <div className="page-content activities-page">
      <PageHeading eyebrow="Participación" title="Actividades de la colla" description="Consulta participantes y referencia económica por separado. Las confirmaciones solo existen en esta demo local." action={<DemoBadge />} />
      <div className="activities-hero"><div><span className="hero-kicker"><Icon name="activity" size={14} />Próxima actividad</span><h2>Sopar de germanor</h2><p>Sábado 12 de diciembre · 21:00 · Restaurant La Nansa</p></div><div className="capacity-orbit"><strong>{42 + (heroJoined ? 1 : 0)}</strong><span>de 56</span><small>participantes demo</small></div></div>
      <div className="activity-grid">
        {activities.map((activity) => {
          const isJoined = joined.includes(activity.id);
          const participantCount = activity.people + (isJoined ? 1 : 0);
          return (
            <article className="activity-card" key={activity.id}>
              <div className="activity-card-top"><span className="activity-date">{activity.date}</span><span className="activity-category">{activity.category}</span></div>
              <h2>{activity.title}</h2>
              <p><Icon name="map-pin" size={15} />{activity.location}</p>
              <div className="activity-capacity"><span><Icon name="users" size={16} /><strong>{participantCount}</strong> participantes</span><span>{activity.capacity - participantCount} plazas libres</span></div>
              <div className="activity-progress"><span style={{ width: `${(participantCount / activity.capacity) * 100}%` }} /></div>
              <div className="activity-price"><span>{activity.price}</span><small>Coste de referencia, no cobro</small></div>
              <p className="settings-local-note">{isJoined ? "Tu participación está confirmada solo en esta sesión." : "Pendiente de confirmación local."}</p>
              <button className={`button ${isJoined ? "button--secondary" : "button--primary"}`} type="button" aria-pressed={isJoined} onClick={() => setJoined((items) => isJoined ? items.filter((id) => id !== activity.id) : [...items, activity.id])}><Icon name={isJoined ? "check" : "plus"} size={17} />{isJoined ? "Retirar confirmación local" : "Confirmar participación demo"}</button>
            </article>
          );
        })}
      </div>
      <section className="panel activity-policy"><span className="module-icon"><Icon name="shield" size={20} /></span><div><h2>Participación y pago son pasos distintos</h2><p>Confirmar la participación solo cambia el contador local. No registra un asistente real, inicia un cobro, modifica una cuota ni crea un movimiento de tesorería.</p></div></section>
    </div>
  );
}
