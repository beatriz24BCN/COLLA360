"use client";

import Link from "next/link";
import { EventCard } from "@/components/dashboard/event-card";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import { DEMO_REFERENCE_DATE, DEMO_REFERENCE_LABEL, demoNews } from "@/features/demo/demo-datasets";
import type { DashboardData, EventSummary } from "@/types/domain";
import { useI18n } from "@/lib/i18n";

export function DashboardView({ data }: { data: DashboardData }) {
  const { locale, t, content } = useI18n();
  const nextCommitment =
    [...data.nextEvents]
      .filter((event) => event.date >= DEMO_REFERENCE_DATE)
      .sort((a, b) => a.date.localeCompare(b.date))[0] ?? data.nextEvents[0];
  const nextEventHref = nextCommitment
    ? `/agenda?evento=${encodeURIComponent(nextCommitment.id)}`
    : "/agenda";

  return (
    <div className="page-content dashboard-page dashboard-mvp">
      <PageHeading
        eyebrow={`${data.collaName} · Situación de demo del ${DEMO_REFERENCE_LABEL}`}
        title={t("morningLaura")}
        description={t("dashboardIntro")}
        action={<DemoBadge />}
      />

      <section className="dashboard-context" aria-label={locale === "ca" ? "Context de la demostració" : "Contexto de la demostración"}>
        <span className="person-context">
          <span className="avatar">LS</span>
          <span><strong>Laura Soler</strong><small>{t("personalDemo")}</small></span>
        </span>
        <p><Icon name="shield" size={15} /> {t("demoNotice")}</p>
      </section>

      {nextCommitment && (
        <section className="dashboard-next" aria-labelledby="next-commitment-title">
          <div className="dashboard-next-date" aria-hidden="true">
            <span>{nextCommitment.dateLabel.split(",")[0]}</span>
            <strong>{nextCommitment.date.slice(-2)}</strong>
            <small>DIC</small>
          </div>
          <div className="dashboard-next-copy">
            <span className={`event-kind${nextCommitment.kind === "Actuación" ? " event-kind--warm" : ""}`}>{content(nextCommitment.kind)}</span>
            <p className="panel-eyebrow">{t("nextCommitment")}</p>
            <h2 id="next-commitment-title">{nextCommitment.title}</h2>
            <div className="dashboard-next-meta">
              <span><Icon name="clock" size={16} />{nextCommitment.dateLabel} · {nextCommitment.time}</span>
              <span><Icon name="map-pin" size={16} />{nextCommitment.location}</span>
            </div>
            <p className="dashboard-response">
              <strong>{responseLabel(nextCommitment, locale)}</strong>
              {nextCommitment.responseDeadline && <span>· Responde antes del {nextCommitment.responseDeadline}</span>}
            </p>
          </div>
          <Link className="button button--primary" href={nextEventHref}>
            {t("reviewRespond")}
            <Icon name="chevron-right" size={17} />
          </Link>
        </section>
      )}

      <section className="dashboard-priority-section" aria-labelledby="pending-title">
        <div className="section-heading">
          <div><p className="panel-eyebrow">{t("forYou")}</p><h2 id="pending-title">{t("pendingTasks")}</h2></div>
          <span className="demo-only-label">{t("demoShort")}</span>
        </div>
        <div className="dashboard-priority-grid">
          <TaskCard
            icon="calendar"
            title={locale === "ca" ? "Confirmar el Sopar de germanor" : "Confirmar el Sopar de germanor"}
            description={locale === "ca" ? "La teva resposta segueix pendent per a la propera activitat." : "Tu respuesta sigue pendiente para la próxima actividad."}
            meta={locale === "ca" ? "Termini: 10 des · 20:00" : "Plazo: 10 dic · 20:00"}
            href={nextEventHref}
            action={t("respond")}
            tone="blue"
          />
          <TaskCard
            icon="news"
            title={locale === "ca" ? "Consultar les places disponibles" : "Consultar las plazas disponibles"}
            description={locale === "ca" ? "Revisa l’avís vigent del Sopar de germanor." : "Revisa el aviso vigente del Sopar de germanor."}
            meta={locale === "ca" ? "Avís de l’activitat del 12 des" : "Aviso de la actividad del 12 dic"}
            href="/noticias?aviso=news-3"
            action={t("seeNotice")}
            tone="coral"
          />
          <TaskCard
            icon="wallet"
            title={locale === "ca" ? "Revisar la teva quota de novembre" : "Revisar tu cuota de noviembre"}
            description={locale === "ca" ? "Consulta l’estat personal de demostració i el seu detall." : "Consulta el estado personal de demostración y su detalle."}
            meta={locale === "ca" ? "Informació personal" : "Información personal"}
            href="/tesoreria?seccion=mine"
            action={t("seeQuota")}
            tone="green"
          />
        </div>
      </section>

      <div className="dashboard-main-grid">
        <section className="panel dashboard-events" aria-labelledby="events-title">
          <div className="panel-heading">
            <div><p className="panel-eyebrow">{t("upcomingCalendar")}</p><h2 id="events-title">{t("collaAgenda")}</h2></div>
            <Link className="text-link" href="/agenda">{locale === "ca" ? "Veure agenda" : "Ver agenda"} <Icon name="chevron-right" size={15} /></Link>
          </div>
          <div className="dashboard-events-grid">
            {data.nextEvents.map((event, index) => (
              <EventCard event={event} featured={index === 0} key={event.id} />
            ))}
          </div>
        </section>

        <section className="panel dashboard-notices" aria-labelledby="notices-title">
          <div className="panel-heading">
            <div><p className="panel-eyebrow">{t("importantInfo")}</p><h2 id="notices-title">{t("collaNotices")}</h2></div>
            <Link className="text-link" href="/noticias">{t("all")} <Icon name="chevron-right" size={15} /></Link>
          </div>
          <div className="dashboard-notice-list">
            {demoNews.slice(0, 3).map((post, index) => (
              <article key={post.id}>
                <span className={`notice-indicator notice-indicator--${index === 0 ? "warning" : "info"}`} aria-hidden="true" />
                <div>
                  <span className="event-kind">{content(post.category)}</span>
                  <h3>{content(post.title)}</h3>
                  <p>{content(post.excerpt)}</p>
                  <small>{post.publishedAt}</small>
                </div>
                <Link className="icon-button" href={`/noticias?aviso=${encodeURIComponent(post.id)}`} aria-label={`Abrir aviso: ${post.title}`}>
                  <Icon name="chevron-right" size={17} />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>

      <details className="panel dashboard-secondary">
        <summary>
          <span><span className="panel-eyebrow">{t("generalView")}</span><strong>{t("collaInfo")}</strong></span>
          <span>{t("showFigures")} <Icon name="chevron-right" size={16} /></span>
        </summary>
        <div className="dashboard-secondary-stats">
          <div><Icon name="users" size={19} /><span><strong>{data.membersCount}</strong><small>{t("membersDemo")}</small></span></div>
          <div><Icon name="people" size={19} /><span><strong>{data.activeMembersCount}</strong><small>{t("activeDemo")}</small></span></div>
          <div><Icon name="calendar" size={19} /><span><strong>{data.nextEvents.length}</strong><small>{t("summaryCommitments")}</small></span></div>
        </div>
        <p className="settings-local-note">{t("figuresCaveat")}</p>
      </details>
    </div>
  );
}

function responseLabel(event: EventSummary, locale: "es" | "ca") {
  if (event.personalResponse === "confirmed") return locale === "ca" ? "Ja has respost: Hi vaig" : "Ya has respondido: Voy";
  if (event.personalResponse === "maybe") return locale === "ca" ? "Ja has respost: Potser" : "Ya has respondido: Quizás";
  if (event.personalResponse === "declined") return locale === "ca" ? "Ja has respost: No hi vaig" : "Ya has respondido: No voy";
  return locale === "ca" ? "La teva resposta està pendent" : "Tu respuesta está pendiente";
}

function TaskCard({
  icon,
  title,
  description,
  meta,
  href,
  action,
  tone,
}: {
  icon: "calendar" | "news" | "wallet";
  title: string;
  description: string;
  meta: string;
  href: string;
  action: string;
  tone: "blue" | "coral" | "green";
}) {
  return (
    <article className={`dashboard-task dashboard-task--${tone}`}>
      <span className="module-icon"><Icon name={icon} size={20} /></span>
      <div><h3>{title}</h3><p>{description}</p><small>{meta}</small></div>
      <Link className="text-link" href={href}>{action}<Icon name="chevron-right" size={15} /></Link>
    </article>
  );
}
