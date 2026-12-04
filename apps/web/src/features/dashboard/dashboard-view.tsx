import Link from "next/link";
import { EventCard } from "@/components/dashboard/event-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import { demoNews } from "@/features/demo/demo-datasets";
import type { DashboardData } from "@/types/domain";

const noticeOrigins: Record<string, string> = {
  "notice-1": "/agenda",
  "notice-3": "/noticias",
};

export function DashboardView({ data }: { data: DashboardData }) {
  const nextCommitment =
    data.nextEvents.find((event) => event.kind === "Actuación") ?? data.nextEvents[0];
  const pendingActions = [
    {
      id: "responses",
      title: "12 respuestas pendientes",
      description: "Revisa quién aún no ha contestado a la actuación.",
      href: "/agenda",
      icon: "people" as const,
      tone: "blue",
    },
    {
      id: "next-event",
      title: "Tu próximo ensayo está en agenda",
      description: "Consulta horario y lugar antes de la semana.",
      href: "/agenda",
      icon: "calendar" as const,
      tone: "coral",
    },
    {
      id: "circular",
      title: "Novedad con cambios de última hora",
      description: "Consulta el comunicado de la Diada d’Hivern.",
      href: "/noticias",
      icon: "news" as const,
      tone: "green",
    },
  ].slice(0, 3);

  return (
    <div className="page-content dashboard-page">
      <div className="dashboard-desktop">
        <PageHeading
          eyebrow={`Buenos días, Laura · ${data.periodLabel}`}
          title="Todo listo para tirar castells."
          description="El pulso de la colla, lo que viene y las decisiones que esperan tu atención."
          action={
            <Link className="button button--secondary dashboard-header-action" href="/agenda">
              <Icon name="calendar" size={18} />
              Ver agenda
            </Link>
          }
        />

        <section className="dashboard-hero" aria-label="Resumen general">
          <div className="hero-copy">
            <span className="hero-kicker">
              <Icon name="sparkles" size={14} />
              La próxima diada se acerca
            </span>
            <h2>Una colla coordinada<br />empieza por estar informada.</h2>
            <p>
              Hay <strong>{data.nextEvents.length} compromisos próximos</strong> y
              {" "}<strong>12 confirmaciones pendientes</strong> en la demo.
            </p>
            <Link className="button button--hero" href="/agenda">
              Revisar la semana
              <Icon name="chevron-right" size={16} />
            </Link>
          </div>
          <div className="hero-structure" aria-hidden="true">
            <span className="hero-orbit" />
            <div className="castle-figure">
              <i className="castle-person castle-person--top" />
              <i className="castle-person castle-person--left" />
              <i className="castle-person castle-person--right" />
              <i className="castle-person castle-person--base-a" />
              <i className="castle-person castle-person--base-b" />
              <i className="castle-person castle-person--base-c" />
            </div>
            <div className="hero-date">
              <strong>06</strong>
              <span>DIC</span>
            </div>
          </div>
        </section>

        <div className="demo-disclaimer">
          <Icon name="shield" size={16} />
          Datos de demostración. Las respuestas, decisiones y cambios de esta pantalla son locales.
          <DemoBadge compact />
        </div>

        <section className="stats-grid" aria-label="Indicadores generales no financieros">
          <StatCard
            icon="users"
            label="Miembros"
            value={String(data.membersCount)}
            detail="Dato agregado de la demo"
            tone="blue"
          />
          <StatCard
            icon="people"
            label="Miembros activos"
            value={String(data.activeMembersCount)}
            detail="Dato agregado, sin listado personal"
            tone="green"
          />
          <StatCard
            icon="calendar"
            label="Próximos compromisos"
            value={String(data.nextEvents.length)}
            detail="Ensayo y actuación mostrados"
            tone="coral"
          />
          <StatCard
            icon="news"
            label="Novedades"
            value={String(demoNews.length)}
            detail="Comunicados disponibles en demo"
            tone="amber"
          />
        </section>

        <AttentionStrip actions={pendingActions} />

        <div className="dashboard-grid">
          <section className="panel upcoming-panel">
            <div className="panel-heading">
              <div>
                <p className="panel-eyebrow">Tu agenda</p>
                <h2>Próximos eventos</h2>
              </div>
              <Link className="text-link" href="/agenda">
                Ver agenda
                <Icon name="chevron-right" size={15} />
              </Link>
            </div>
            <div className="events-grid">
              {data.nextEvents.map((event, index) => (
                <EventCard event={event} featured={index === 0} key={event.id} />
              ))}
            </div>
          </section>

          <section className="panel notices-panel" aria-labelledby="desktop-notices-title">
            <div className="panel-heading">
              <div>
                <p className="panel-eyebrow">Pendientes</p>
                <h2 id="desktop-notices-title">Avisos importantes</h2>
              </div>
              <Icon name="bell" size={18} />
            </div>
            <NoticeList notices={data.notices} />
          </section>

          <section className="panel movements-panel dashboard-news-panel">
            <div className="panel-heading">
              <div>
                <p className="panel-eyebrow">Actividad de la colla</p>
                <h2>Cambios y novedades recientes</h2>
              </div>
              <Link className="text-link" href="/noticias">
                Ver noticias
                <Icon name="chevron-right" size={15} />
              </Link>
            </div>
            <div className="dashboard-news-summary">
              {demoNews.slice(0, 2).map((post) => (
                <article key={post.id}>
                  <span className="event-kind">{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <small>{post.author} · {post.publishedAt}</small>
                </article>
              ))}
            </div>
          </section>

          <details className="panel dashboard-secondary-metrics">
            <summary className="panel-heading">
              <span>
                <span className="panel-eyebrow">Indicadores secundarios</span>
                <strong>Ver contexto general de la demo</strong>
              </span>
              <span>Mostrar u ocultar</span>
            </summary>
            <div className="dashboard-detail-grid">
              <div><Icon name="calendar" size={18} /><span><strong>{data.nextEvents.length}</strong><small>Próximos eventos</small></span></div>
              <div><Icon name="people" size={18} /><span><strong>12</strong><small>Respuestas pendientes demo</small></span></div>
              <div><Icon name="news" size={18} /><span><strong>{demoNews.length}</strong><small>Novedades disponibles</small></span></div>
            </div>
            <p className="settings-local-note">
              Los indicadores no incluyen importes, movimientos, contactos ni listados de personas.
            </p>
          </details>
        </div>
      </div>

      <div className="dashboard-mobile">
        <div className="mobile-greeting">
          <div>
            <p>{data.collaName}</p>
            <h1>Bon dia, Laura</h1>
          </div>
          <DemoBadge compact />
        </div>

        <div className="demo-disclaimer">
          <Icon name="shield" size={16} />
          Demo local con datos ficticios: las respuestas y cambios no se guardan ni tienen efecto real.
        </div>

        {nextCommitment && (
          <section className="panel upcoming-panel" aria-labelledby="mobile-next-commitment-title">
            <div className="panel-heading">
              <div>
                <p className="panel-eyebrow">Tu próximo compromiso</p>
                <h2 id="mobile-next-commitment-title">{nextCommitment.title}</h2>
              </div>
              <Link className="text-link" href="/agenda">
                Abrir agenda
                <Icon name="chevron-right" size={15} />
              </Link>
            </div>
            <span className={`event-kind${nextCommitment.kind === "Actuación" ? " event-kind--warm" : ""}`}>
              {nextCommitment.kind}
            </span>
            <p>{nextCommitment.dateLabel} · {nextCommitment.time}</p>
            <p><Icon name="map-pin" size={14} /> {nextCommitment.location}</p>
            <p className="event-attendance-summary">
              {nextCommitment.attendanceConfirmed} respuestas afirmativas de demo; no confirman asistencia real.
            </p>
            <Link className="button button--primary" href="/agenda">
              Revisar y responder
              <Icon name="chevron-right" size={16} />
            </Link>
          </section>
        )}

        <section aria-labelledby="mobile-pending-actions-title">
          <h2 id="mobile-pending-actions-title" className="sr-only">Acciones pendientes</h2>
          <AttentionStrip actions={pendingActions} />
        </section>

        <section className="panel notices-panel" aria-labelledby="mobile-notices-title">
          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">No te lo pierdas</p>
              <h2 id="mobile-notices-title">Avisos importantes</h2>
            </div>
            <Icon name="bell" size={18} />
          </div>
          <NoticeList notices={data.notices} />
        </section>

        <section className="panel" aria-labelledby="mobile-activity-title">
          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">Actividad relevante</p>
              <h2 id="mobile-activity-title">Últimas novedades para ti</h2>
            </div>
            <Link className="text-link" href="/noticias">
              Ver noticias
              <Icon name="chevron-right" size={15} />
            </Link>
          </div>
          <div className="news-grid">
            {demoNews.slice(0, 2).map((post) => (
              <article className="news-card" key={post.id}>
                <span className="event-kind">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <small>{post.publishedAt}</small>
                <Link className="card-link" href="/noticias">
                  Leer en Noticias
                  <Icon name="chevron-right" size={15} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <details className="panel">
          <summary className="panel-heading">
            <span>
              <span className="panel-eyebrow">Vista secundaria</span>
              <strong>Métricas generales</strong>
            </span>
            <span>Mostrar u ocultar</span>
          </summary>
          <div className="stats-grid" aria-label="Métricas generales de demostración">
            <article className="stat-card">
              <Icon name="calendar" size={20} />
              <span><strong>{data.nextEvents.length}</strong><small>Compromisos en el resumen</small></span>
            </article>
            <article className="stat-card">
              <Icon name="users" size={20} />
              <span><strong>{data.membersCount}</strong><small>Miembros totales agregados</small></span>
            </article>
            <article className="stat-card">
              <Icon name="people" size={20} />
              <span><strong>{data.activeMembersCount}</strong><small>Miembros activos agregados</small></span>
            </article>
            <article className="stat-card">
              <Icon name="news" size={20} />
              <span><strong>{demoNews.length}</strong><small>Novedades en la demo</small></span>
            </article>
          </div>
          <p>Se ocultan importes, movimientos y listados de personas; consulta sus áreas autorizadas.</p>
        </details>
      </div>
    </div>
  );
}

function AttentionStrip({
  actions,
}: {
  actions: Array<{
    id: string;
    title: string;
    description: string;
    href: string;
    icon: "people" | "calendar" | "news";
    tone: string;
  }>;
}) {
  return (
    <section className="dashboard-attention-strip" aria-label="Acciones pendientes">
      {actions.map((action) => (
        <div key={action.id}>
          <span className={`attention-icon attention-icon--${action.tone}`}>
            <Icon name={action.icon} size={18} />
          </span>
          <p>
            <strong>{action.title}</strong>
            <span>{action.description}</span>
          </p>
          <Link href={action.href}>Abrir</Link>
        </div>
      ))}
    </section>
  );
}

function NoticeList({
  notices,
}: {
  notices: DashboardData["notices"];
}) {
  return (
    <ul className="notice-list">
      {notices.filter((notice) => notice.id !== "notice-2").map((notice) => (
        <li key={notice.id}>
          <span className={`notice-indicator notice-indicator--${notice.tone}`} aria-hidden="true" />
          <span>
            <strong>{notice.title}</strong>
            <p>{notice.description}</p>
            <small>{notice.dateLabel}</small>{" "}
            <Link href={noticeOrigins[notice.id] ?? "/noticias"}>Ver origen</Link>
          </span>
        </li>
      ))}
    </ul>
  );
}
