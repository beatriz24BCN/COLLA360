"use client";

import { useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import { useI18n } from "@/lib/i18n";

const activities = [
  { id: "activity-1", date: "12 DIC", title: "Sopar de germanor", location: "Restaurant La Nansa", people: 42, capacity: 56, price: "18 €", status: "open", category: "Comida" },
  { id: "activity-2", date: "19 DIC", title: "Sortida de Nadal", location: "Vilanova i la Geltrú", people: 31, capacity: 45, price: "12 €", status: "open", category: "Excursión" },
  { id: "activity-3", date: "15 ENE", title: "Curs de primers auxilis", location: "Local social", people: 18, capacity: 24, price: "Gratuito", status: "open", category: "Formación" },
];

export function ActivitiesView() {
  const { locale, content } = useI18n();
  const [joined, setJoined] = useState<string[]>([]);
  const heroJoined = joined.includes(activities[0].id);
  return (
    <div className="page-content activities-page">
      <PageHeading eyebrow={locale === "ca" ? "Participació" : "Participación"} title={locale === "ca" ? "Activitats de la colla" : "Actividades de la colla"} description={locale === "ca" ? "Consulta participants i referència econòmica per separat. Les confirmacions només existeixen en aquesta demo local." : "Consulta participantes y referencia económica por separado. Las confirmaciones solo existen en esta demo local."} action={<DemoBadge />} />
      <div className="activities-hero"><div><span className="hero-kicker"><Icon name="activity" size={14} />{locale === "ca" ? "Propera activitat" : "Próxima actividad"}</span><h2>Sopar de germanor</h2><p>{locale === "ca" ? "Dissabte 12 de desembre" : "Sábado 12 de diciembre"} · 21:00 · Restaurant La Nansa</p></div><div className="capacity-orbit"><strong>{42 + (heroJoined ? 1 : 0)}</strong><span>{locale === "ca" ? "de" : "de"} 56</span><small>{locale === "ca" ? "participants demo" : "participantes demo"}</small></div></div>
      <div className="activity-grid">
        {activities.map((activity) => {
          const isJoined = joined.includes(activity.id);
          const participantCount = activity.people + (isJoined ? 1 : 0);
          return (
            <article className="activity-card" key={activity.id}>
              <div className="activity-card-top"><span className="activity-date">{activity.date.replace("DIC", locale === "ca" ? "DES" : "DIC").replace("ENE", locale === "ca" ? "GEN" : "ENE")}</span><span className="activity-category">{content(activity.category)}</span></div>
              <h2>{activity.title}</h2>
              <p><Icon name="map-pin" size={15} />{activity.location}</p>
              <div className="activity-capacity"><span><Icon name="users" size={16} /><strong>{participantCount}</strong> {locale === "ca" ? "participants" : "participantes"}</span><span>{activity.capacity - participantCount} {locale === "ca" ? "places lliures" : "plazas libres"}</span></div>
              <div className="activity-progress"><span style={{ width: `${(participantCount / activity.capacity) * 100}%` }} /></div>
              <div className="activity-price"><span>{content(activity.price)}</span><small>{locale === "ca" ? "Cost de referència, no cobrament" : "Coste de referencia, no cobro"}</small></div>
              <p className="settings-local-note">{isJoined ? (locale === "ca" ? "La teva participació està confirmada només en aquesta sessió." : "Tu participación está confirmada solo en esta sesión.") : (locale === "ca" ? "Pendent de confirmació local." : "Pendiente de confirmación local.")}</p>
              <button className={`button ${isJoined ? "button--secondary" : "button--primary"}`} type="button" aria-pressed={isJoined} onClick={() => setJoined((items) => isJoined ? items.filter((id) => id !== activity.id) : [...items, activity.id])}><Icon name={isJoined ? "check" : "plus"} size={17} />{isJoined ? (locale === "ca" ? "Retirar confirmació local" : "Retirar confirmación local") : (locale === "ca" ? "Confirmar participació demo" : "Confirmar participación demo")}</button>
            </article>
          );
        })}
      </div>
      <section className="panel activity-policy"><span className="module-icon"><Icon name="shield" size={20} /></span><div><h2>{locale === "ca" ? "Participació i pagament són passos diferents" : "Participación y pago son pasos distintos"}</h2><p>{locale === "ca" ? "Confirmar la participació només canvia el comptador local. No registra un assistent real, inicia un cobrament, modifica una quota ni crea un moviment de tresoreria." : "Confirmar la participación solo cambia el contador local. No registra un asistente real, inicia un cobro, modifica una cuota ni crea un movimiento de tesorería."}</p></div></section>
    </div>
  );
}
