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
  return (
    <div className="page-content activities-page">
      <PageHeading eyebrow="Participación" title="Actividades de la colla" description="Inscripciones, aforos, comidas y pagos asociados sin perder la dimensión social." action={<DemoBadge />} />
      <div className="activities-hero"><div><span className="hero-kicker"><Icon name="activity" size={14} />Próxima actividad</span><h2>Sopar de germanor</h2><p>Sábado 12 de diciembre · 21:00 · Restaurant La Nansa</p></div><div className="capacity-orbit"><strong>42</strong><span>de 56</span><small>inscritos</small></div></div>
      <div className="activity-grid">
        {activities.map((activity) => {
          const isJoined = joined.includes(activity.id);
          return (
            <article className="activity-card" key={activity.id}>
              <div className="activity-card-top"><span className="activity-date">{activity.date}</span><span className="activity-category">{activity.category}</span></div>
              <h2>{activity.title}</h2>
              <p><Icon name="map-pin" size={15} />{activity.location}</p>
              <div className="activity-capacity"><span><Icon name="users" size={16} /><strong>{activity.people}</strong> personas</span><span>{activity.capacity - activity.people} plazas libres</span></div>
              <div className="activity-progress"><span style={{ width: `${(activity.people / activity.capacity) * 100}%` }} /></div>
              <div className="activity-price"><span>{activity.price}</span><small>{activity.price === "Gratuito" ? "Sin pago asociado" : "Pago de demo asociado"}</small></div>
              <button className={`button ${isJoined ? "button--secondary" : "button--primary"}`} type="button" onClick={() => setJoined((items) => isJoined ? items.filter((id) => id !== activity.id) : [...items, activity.id])}><Icon name={isJoined ? "check" : "plus"} size={17} />{isJoined ? "Inscrito en demo" : "Inscribirme"}</button>
            </article>
          );
        })}
      </div>
      <section className="panel activity-policy"><span className="module-icon"><Icon name="shield" size={20} /></span><div><h2>Pagos asociados sin simulación financiera</h2><p>Las inscripciones sirven para diseñar el flujo. No se realizan cobros ni se modifican cuotas o movimientos.</p></div></section>
    </div>
  );
}
