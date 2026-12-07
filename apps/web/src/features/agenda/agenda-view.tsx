"use client";

import { useEffect, useMemo, useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import { DEMO_REFERENCE_DATE, DEMO_REFERENCE_LABEL } from "@/features/demo/demo-datasets";
import { useI18n } from "@/lib/i18n";
import type { AgendaEvent, AttendanceResponse } from "@/types/domain";

type ListFilter = "upcoming" | "all" | "history";

function isoDate(date: Date) {
  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0"),
  ].join("-");
}

function monthLabel(date: Date, locale: "es" | "ca") {
  return new Intl.DateTimeFormat(locale === "ca" ? "ca-ES" : "es-ES", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function calendarDays(month: Date) {
  const first = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth(), 1));
  const mondayOffset = (first.getUTCDay() + 6) % 7;
  const start = new Date(first);
  start.setUTCDate(1 - mondayOffset);
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    return date;
  });
}

export function AgendaView({
  events,
  initialEventId,
}: {
  events: AgendaEvent[];
  initialEventId?: string;
}) {
  const { locale, t, content } = useI18n();
  const [mode, setMode] = useState<"list" | "calendar">("list");
  const [filter, setFilter] = useState<ListFilter>(() => {
    const selected = events.find((event) => event.id === initialEventId);
    return selected && selected.date < DEMO_REFERENCE_DATE ? "all" : "upcoming";
  });
  const [month, setMonth] = useState(new Date("2026-12-01T00:00:00Z"));
  const [responses, setResponses] = useState<Record<string, AttendanceResponse>>({});
  const [expandedEventId, setExpandedEventId] = useState<string | null>(
    events.some((event) => event.id === initialEventId) ? initialEventId ?? null : null,
  );

  useEffect(() => {
    if (!initialEventId || !events.some((event) => event.id === initialEventId)) return;
    requestAnimationFrame(() => {
      document.getElementById(`event-${initialEventId}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  }, [events, initialEventId]);

  const visibleEvents = useMemo(
    () =>
      [...events]
        .filter((event) => {
          if (filter === "upcoming") return event.date >= DEMO_REFERENCE_DATE;
          if (filter === "history") return event.date < DEMO_REFERENCE_DATE;
          return true;
        })
        .sort((a, b) =>
          filter === "history" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
        ),
    [events, filter],
  );

  const monthEvents = events.filter((event) => event.date.startsWith(isoDate(month).slice(0, 7)));
  const days = calendarDays(month);

  const moveMonth = (offset: number) => {
    setMonth((current) =>
      new Date(Date.UTC(current.getUTCFullYear(), current.getUTCMonth() + offset, 1)),
    );
  };

  const eventCard = (event: AgendaEvent) => {
    const response = responses[event.id] ?? "pending";
    const localizedResponseLabels: Record<AttendanceResponse, string> = {
      confirmed: t("yes"),
      maybe: t("maybe"),
      declined: t("no"),
      pending: t("noResponse"),
    };
    const isExpanded = expandedEventId === event.id;
    const monthShort = new Intl.DateTimeFormat(locale === "ca" ? "ca-ES" : "es-ES", {
      month: "short",
      timeZone: "UTC",
    }).format(new Date(`${event.date}T12:00:00Z`));

    return (
      <article
        className={`agenda-event${expandedEventId === event.id ? " agenda-event--focused" : ""}`}
        id={`event-${event.id}`}
        key={event.id}
      >
        <div className={`event-date-block${event.type === "Actuación" ? " event-date-block--warm" : ""}`}>
          <strong>{event.date.slice(-2)}</strong>
          <span>{monthShort.toUpperCase()}</span>
        </div>
        <div className="agenda-event-body">
          <div className="event-title-line">
            <span className="event-kind">{content(event.type)}</span>
            {event.status === "changed" && <span className="changed-label">{locale === "ca" ? "Hora actualitzada" : "Hora actualizada"}</span>}
            {event.status === "cancelled" && <span className="changed-label">{locale === "ca" ? "Cancel·lat" : "Cancelado"}</span>}
          </div>
          <h2>{event.title}</h2>
          <p>
            <Icon name="clock" size={14} />
            {event.time}
            <Icon name="map-pin" size={14} />
            {event.location}
          </p>
          <div className="event-attendance-summary" aria-label={locale === "ca" ? "Respostes de demostració del grup" : "Respuestas de demostración del grupo"}>
            <span><strong>{event.confirmed}</strong> {locale === "ca" ? "han dit que hi van" : "han dicho que van"}</span>
            <span>{event.maybe} {t("maybe").toLocaleLowerCase()}</span>
            <span>{event.declined} {locale === "ca" ? "no hi van" : "no van"}</span>
          </div>
          {event.relatedActivity && <small className="activity-payment-note">{event.relatedActivity}</small>}

          <p><strong>{t("yourResponseDemo")}</strong> · {localizedResponseLabels[response]}</p>
          <div className="rsvp-actions" role="group" aria-label={`${locale === "ca" ? "Respondre a" : "Responder a"} ${event.title}`}>
            {(["confirmed", "maybe", "declined"] as AttendanceResponse[]).map((value) => (
              <button
                className={response === value ? `is-selected is-${value}` : ""}
                type="button"
                key={value}
                disabled={event.status === "cancelled"}
                aria-pressed={response === value}
                style={{ minHeight: 44 }}
                onClick={() =>
                  setResponses((current) => ({ ...current, [event.id]: value }))
                }
              >
                {value === "confirmed" && <Icon name="check" size={16} />}
                {localizedResponseLabels[value]}
              </button>
            ))}
          </div>
          {response !== "pending" && (
            <p className="rsvp-feedback" role="status">
              {t("responseLocal")}: {localizedResponseLabels[response]}. {t("notSent")}
            </p>
          )}
          <button
            className="card-link"
            type="button"
            aria-expanded={isExpanded}
            onClick={() => setExpandedEventId(isExpanded ? null : event.id)}
          >
            {isExpanded ? (locale === "ca" ? "Amagar detalls" : "Ocultar detalles") : (locale === "ca" ? "Veure detalls" : "Ver detalles")}
            <Icon name="chevron-right" size={15} />
          </button>
          {isExpanded && (
            <div className="agenda-event-detail">
              <p>{new Intl.DateTimeFormat(locale === "ca" ? "ca-ES" : "es-ES", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${event.date}T12:00:00Z`))}. {locale === "ca" ? "Capacitat prevista" : "Capacidad prevista"}: {event.capacity} {locale === "ca" ? "persones" : "personas"}.</p>
              <p>
                {locale === "ca"
                  ? "Aquestes xifres i la teva resposta són RSVP de demostració, no control de presència: no queda constància d’assistència real."
                  : "Estas cifras y tu respuesta son RSVP de demostración, no control de presencia: no queda constancia de asistencia real."}
              </p>
              <p><strong>{t("realAttendance")}:</strong> {t("notRegisteredDemo")}.</p>
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="page-content agenda-page">
      <PageHeading
        eyebrow={locale === "ca" ? "Organització" : "Organización"}
        title={t("collaAgenda")}
        description={t("agendaDescription")}
        action={<DemoBadge />}
      />
      <div className="demo-disclaimer">
        <Icon name="shield" size={16} />
        <span><strong>{locale === "ca" ? `Situació de demo del 7 de desembre de 2026.` : `Situación de demo del ${DEMO_REFERENCE_LABEL}.`}</strong> {t("agendaDemo")}</span>
      </div>

      <div className="segmented-tabs" role="group" aria-label={locale === "ca" ? "Presentació de l’agenda" : "Presentación de la agenda"}>
        <button
          className={mode === "list" ? "is-active" : ""}
          type="button"
          aria-pressed={mode === "list"}
          onClick={() => setMode("list")}
        >
          {t("list")}
        </button>
        <button
          className={mode === "calendar" ? "is-active" : ""}
          type="button"
          aria-pressed={mode === "calendar"}
          onClick={() => setMode("calendar")}
        >
          {t("calendar")}
        </button>
      </div>

      {mode === "list" ? (
        <section className="agenda-list-panel" aria-label={locale === "ca" ? "Llista de compromisos" : "Lista de compromisos"}>
          <div className="segmented-tabs compact" role="group" aria-label={locale === "ca" ? "Període d’agenda" : "Periodo de agenda"}>
            {([
              ["upcoming", locale === "ca" ? "Propers" : "Próximos"],
              ["all", "Todos"],
              ["history", t("history")],
            ] as const).map(([value, label]) => (
              <button
                className={filter === value ? "is-active" : ""}
                type="button"
                aria-pressed={filter === value}
                key={value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
          {visibleEvents.length ? (
            visibleEvents.map(eventCard)
          ) : (
            <div className="panel empty-search">
              <h2>{locale === "ca" ? "No hi ha compromisos en aquest període" : "No hay compromisos en este periodo"}</h2>
              <p>{locale === "ca" ? "Tria Tots o desplaça’t pel calendari per explorar la demo." : "Elige Todos o desplázate por el calendario para explorar la demo."}</p>
            </div>
          )}
        </section>
      ) : (
        <section className="panel calendar-panel" aria-label={locale === "ca" ? "Calendari de compromisos" : "Calendario de compromisos"}>
          <div className="calendar-toolbar">
            <div>
              <p className="panel-eyebrow">Calendario de demo</p>
              <h2>{monthLabel(month, locale)}</h2>
            </div>
            <div className="calendar-actions">
              <button className="icon-button" type="button" aria-label={t("previousMonth")} onClick={() => moveMonth(-1)}>
                <Icon name="chevron-right" className="rotate-180" size={18} />
              </button>
              <button
                className="button button--secondary"
                type="button"
                onClick={() => setMonth(new Date("2026-12-01T00:00:00Z"))}
              >
                {t("demoMonth")}
              </button>
              <button className="icon-button" type="button" aria-label={t("nextMonth")} onClick={() => moveMonth(1)}>
                <Icon name="chevron-right" size={18} />
              </button>
            </div>
          </div>
          <div className="calendar-weekdays" aria-hidden="true">
            {["L", "M", "X", "J", "V", "S", "D"].map((day) => <span key={day}>{day}</span>)}
          </div>
          <div className="calendar-grid">
            {days.map((date) => {
              const dateString = isoDate(date);
              const dayEvents = events.filter((event) => event.date === dateString);
              return (
                <div
                  className={`calendar-day${date.getUTCMonth() !== month.getUTCMonth() ? " outside-month" : ""}${dateString === DEMO_REFERENCE_DATE ? " today" : ""}`}
                  key={dateString}
                  aria-label={`${date.toLocaleDateString(locale === "ca" ? "ca-ES" : "es-ES", { timeZone: "UTC" })}${dayEvents.length ? `: ${dayEvents.map((event) => event.title).join(", ")}` : ""}`}
                >
                  <span>{date.getUTCDate()}</span>
                  {dayEvents.map((event) => (
                    <i className={event.type === "Actuación" ? "event-warm" : ""} key={event.id} title={event.title}>
                      <span>{event.title}</span>
                    </i>
                  ))}
                </div>
              );
            })}
          </div>
          <div className="calendar-key">
            <span><i className="key-blue" />Ensayo</span>
            <span><i className="key-coral" />Actuación</span>
            <span><i className="key-green" />Actividad</span>
          </div>
          <div className="agenda-list-panel">
            <h2>{locale === "ca" ? "Compromisos de" : "Compromisos de"} {monthLabel(month, locale)}</h2>
            {monthEvents.length ? monthEvents.map(eventCard) : (
              <p>No hay compromisos registrados para este mes en la demo.</p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
