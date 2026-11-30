"use client";

import { useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { AgendaEvent, AttendanceResponse } from "@/types/domain";

const responseLabels: Record<AttendanceResponse, string> = {
  confirmed: "Voy",
  maybe: "Quizás",
  declined: "No voy",
  pending: "Sin responder",
};

export function AgendaView({ events }: { events: AgendaEvent[] }) {
  const [view, setView] = useState<"calendar" | "history">("calendar");
  const [responses, setResponses] = useState<Record<string, AttendanceResponse>>({});

  return (
    <div className="page-content agenda-page">
      <PageHeading eyebrow="Organización" title="Agenda de la colla" description="Ensayos, actuaciones y actividades con una respuesta clara desde cualquier dispositivo." action={<DemoBadge />} />
      <div className="agenda-layout">
        <section className="panel calendar-panel">
          <div className="calendar-toolbar"><div><p className="panel-eyebrow">Calendario</p><h2>Diciembre 2026</h2></div><div className="calendar-actions"><button className="icon-button" type="button" aria-label="Mes anterior"><Icon name="chevron-right" className="rotate-180" size={18} /></button><button className="button button--secondary" type="button">Hoy</button><button className="icon-button" type="button" aria-label="Mes siguiente"><Icon name="chevron-right" size={18} /></button></div></div>
          <div className="calendar-weekdays">{["L", "M", "X", "J", "V", "S", "D"].map((day) => <span key={day}>{day}</span>)}</div>
          <div className="calendar-grid">
            {Array.from({ length: 35 }, (_, index) => {
              const day = index - 1;
              const hasEvent = [3, 6, 12].includes(day);
              return <div className={`calendar-day${day < 1 || day > 31 ? " outside-month" : ""}${day === 3 ? " today" : ""}`} key={index}><span>{day < 1 ? 30 + day : day > 31 ? day - 31 : day}</span>{hasEvent && <i className={day === 6 ? "event-warm" : ""}><span>{day === 3 ? "Ensayo" : day === 6 ? "Diada" : "Sopar"}</span></i>}</div>;
            })}
          </div>
          <div className="calendar-key"><span><i className="key-blue" />Ensayo</span><span><i className="key-coral" />Actuación</span><span><i className="key-green" />Actividad</span></div>
        </section>

        <section className="agenda-list-panel">
          <div className="segmented-tabs compact" role="tablist" aria-label="Vista de agenda"><button className={view === "calendar" ? "is-active" : ""} type="button" onClick={() => setView("calendar")}>Próximos</button><button className={view === "history" ? "is-active" : ""} type="button" onClick={() => setView("history")}>Histórico</button></div>
          {(view === "history" ? [...events].reverse() : events.filter((event) => event.date.startsWith("2026-12"))).map((event) => {
            const response = responses[event.id] ?? "pending";
            return (
              <article className="agenda-event" key={event.id}>
                <div className={`event-date-block${event.type === "Actuación" ? " event-date-block--warm" : ""}`}><strong>{event.date.slice(-2)}</strong><span>DIC</span></div>
                <div className="agenda-event-body">
                  <div className="event-title-line"><span className="event-kind">{event.type}</span>{event.status === "changed" && <span className="changed-label">Hora actualizada</span>}</div>
                  <h2>{event.title}</h2>
                  <p><Icon name="clock" size={14} />{event.time}<Icon name="map-pin" size={14} />{event.location}</p>
                  <div className="event-attendance-summary"><span><strong>{event.confirmed}</strong> confirmados</span><span>{event.maybe} quizás</span><span>{event.declined} no van</span></div>
                  {event.relatedActivity && <small className="activity-payment-note">{event.relatedActivity}</small>}
                  <div className="rsvp-actions" role="group" aria-label={`Confirmar asistencia a ${event.title}`}>
                    {(["confirmed", "maybe", "declined"] as AttendanceResponse[]).map((value) => <button className={response === value ? `is-selected is-${value}` : ""} type="button" key={value} onClick={() => setResponses((current) => ({ ...current, [event.id]: value }))}>{value === "confirmed" && <Icon name="check" size={14} />}{responseLabels[value]}</button>)}
                  </div>
                  {response !== "pending" && <p className="rsvp-feedback" role="status">Tu respuesta de demo: {responseLabels[response]}.</p>}
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
