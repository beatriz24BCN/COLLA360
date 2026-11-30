import Link from "next/link";
import type { EventSummary } from "@/types/domain";
import { Icon } from "@/components/ui/icon";

export function EventCard({ event, featured = false }: { event: EventSummary; featured?: boolean }) {
  const confirmationRate = Math.round((event.attendanceConfirmed / event.attendanceExpected) * 100);

  return (
    <article className={`event-card${featured ? " event-card--featured" : ""}`}>
      <div className="event-card-top">
        <span className={`event-kind${event.kind === "Actuación" ? " event-kind--warm" : ""}`}>
          {event.kind}
        </span>
        <span className="event-date">{event.dateLabel}</span>
      </div>
      <h3>{event.title}</h3>
      <div className="event-meta">
        <span>
          <Icon name="clock" size={15} />
          {event.time}
        </span>
        <span>
          <Icon name="map-pin" size={15} />
          {event.location}
        </span>
      </div>
      <div className="attendance-row">
        <span>
          <span className="avatar-stack" aria-hidden="true">
            <i>JM</i>
            <i>AR</i>
            <i>+4</i>
          </span>
          <strong>{event.attendanceConfirmed}</strong> confirmados
        </span>
        <span>{confirmationRate}%</span>
      </div>
      <div className="progress-track" aria-label={`${confirmationRate}% de asistencia confirmada`}>
        <span style={{ width: `${confirmationRate}%` }} />
      </div>
      <Link className="card-link" href="/agenda">
        Ver detalles
        <Icon name="chevron-right" size={15} />
      </Link>
    </article>
  );
}
