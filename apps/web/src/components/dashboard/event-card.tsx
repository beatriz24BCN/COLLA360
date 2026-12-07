import Link from "next/link";
import type { EventSummary } from "@/types/domain";
import { Icon } from "@/components/ui/icon";
import { useI18n } from "@/lib/i18n";

export function EventCard({ event, featured = false }: { event: EventSummary; featured?: boolean }) {
  const { locale, content } = useI18n();
  const confirmationRate = Math.round((event.attendanceConfirmed / event.attendanceExpected) * 100);
  const href = `/agenda?evento=${encodeURIComponent(event.id)}`;

  return (
    <article className={`event-card${featured ? " event-card--featured" : ""}`}>
      <div className="event-card-top">
        <span className={`event-kind${event.kind === "Actuación" ? " event-kind--warm" : ""}`}>
          {content(event.kind)}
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
          <strong>{event.attendanceConfirmed}</strong> {locale === "ca" ? "respostes «Hi vaig»" : "respuestas “Voy”"}
        </span>
        <span>{confirmationRate}%</span>
      </div>
      <div className="progress-track" aria-label={`${confirmationRate}% ${locale === "ca" ? "de respostes afirmatives" : "de respuestas afirmativas"}`}>
        <span style={{ width: `${confirmationRate}%` }} />
      </div>
      <Link className="card-link" href={href}>
        {locale === "ca" ? "Veure detalls" : "Ver detalles"}
        <Icon name="chevron-right" size={15} />
      </Link>
    </article>
  );
}
