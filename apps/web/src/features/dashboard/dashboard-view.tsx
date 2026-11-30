import Link from "next/link";
import { EventCard } from "@/components/dashboard/event-card";
import { MovementList } from "@/components/dashboard/movement-list";
import { NoticeList } from "@/components/dashboard/notice-list";
import { StatCard } from "@/components/dashboard/stat-card";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { DashboardData } from "@/types/domain";
import { demoNews, demoPeople, demoTreasury } from "@/features/demo/demo-datasets";

const eur = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
});

export function DashboardView({ data }: { data: DashboardData }) {
  return (
    <div className="page-content dashboard-page">
      <PageHeading
        eyebrow={`Buenos días, Laura · ${data.periodLabel}`}
        title="Todo listo para tirar castells."
        description="Aquí tienes el pulso de la colla y lo que necesita tu atención."
        action={
          <Link className="button button--secondary dashboard-header-action" href="/agenda">
            <Icon name="calendar" size={18} />
            Ver agenda
          </Link>
        }
      />

      <div className="mobile-greeting">
        <div>
          <p>Colla Blaugrana</p>
          <h1>Bon dia, Laura</h1>
        </div>
        <DemoBadge compact />
      </div>

      <section className="dashboard-hero" aria-label="Resumen general">
        <div className="hero-copy">
          <span className="hero-kicker">
            <Icon name="sparkles" size={14} />
            La próxima diada se acerca
          </span>
          <h2>Una colla coordinada<br />empieza por estar informada.</h2>
          <p>
            Tenéis <strong>2 eventos</strong> y <strong>12 confirmaciones pendientes</strong> esta semana.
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
        Esta pantalla muestra datos ficticios y no realiza operaciones reales.
        <DemoBadge compact />
      </div>

      <section className="stats-grid" aria-label="Indicadores principales">
        <StatCard
          icon="users"
          label="Miembros"
          value={String(data.membersCount)}
          detail={`${data.activeMembersCount} activos · ${Math.round(data.activeMembersCount * 0.87)} participación prevista`}
          tone="blue"
        />
        <StatCard
          icon="wallet"
          label="Balance"
          value={eur.format(data.treasury.balance)}
          detail={`+${eur.format(data.treasury.monthlyIncome - data.treasury.monthlyExpenses)} este mes`}
          tone="green"
        />
        <StatCard
          icon="clock"
          label="Cuotas pendientes"
          value={eur.format(data.treasury.pendingFees)}
          detail={`${data.treasury.pendingFeesMembers} miembros`}
          tone="amber"
        />
        <StatCard
          icon="calendar"
          label="Próximos eventos"
          value="2"
          detail="En los próximos 7 días"
          tone="coral"
        />
      </section>

      <section className="dashboard-attention-strip" aria-label="Atención operativa">
        <div><span className="attention-icon attention-icon--coral"><Icon name="clock" size={18} /></span><p><strong>{demoTreasury.expenses.filter((expense) => expense.status === "pending").length} gasto pendiente</strong><span>Esperando aprobación · {eur.format(demoTreasury.pendingApproval)}</span></p><Link href="/tesoreria">Revisar</Link></div>
        <div><span className="attention-icon attention-icon--blue"><Icon name="people" size={18} /></span><p><strong>12 confirmaciones</strong><span>Agenda de la semana</span></p><Link href="/agenda">Ver</Link></div>
        <div><span className="attention-icon attention-icon--green"><Icon name="news" size={18} /></span><p><strong>{demoNews.length} novedades</strong><span>Una requiere atención</span></p><Link href="/noticias">Leer</Link></div>
      </section>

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

        <section className="panel notices-panel">
          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">Pendientes</p>
              <h2>Avisos importantes</h2>
            </div>
            <button className="icon-button icon-button--small" type="button" aria-label="No hay nuevas acciones disponibles en la demo">
              <Icon name="bell" size={18} />
            </button>
          </div>
          <NoticeList notices={data.notices} />
        </section>

        <section className="panel movements-panel">
          <div className="panel-heading">
            <div>
              <p className="panel-eyebrow">Tesorería</p>
              <h2>Últimos movimientos</h2>
            </div>
            <Link className="text-link" href="/tesoreria">
              Ver tesorería
              <Icon name="chevron-right" size={15} />
            </Link>
          </div>
          <div className="treasury-summary">
            <div>
              <span>Ingresos de noviembre</span>
              <strong>{eur.format(data.treasury.monthlyIncome)}</strong>
            </div>
            <div>
              <span>Gastos de noviembre</span>
              <strong>{eur.format(data.treasury.monthlyExpenses)}</strong>
            </div>
          </div>
          <MovementList movements={data.movements} />
        </section>

        <section className="panel community-pulse">
          <div className="panel-heading">
            <div><p className="panel-eyebrow">Comunidad</p><h2>Pulso de la colla</h2></div>
            <Link className="text-link" href="/personas">Ver personas <Icon name="chevron-right" size={15} /></Link>
          </div>
          <div className="community-pulse-content">
            <div className="attendance-ring" aria-label="87 por ciento de asistencia media"><strong>87%</strong><span>asistencia</span></div>
            <div className="member-pulse-list">
              {demoPeople.filter((person) => person.status === "active").slice(0, 3).map((person) => <div key={person.id}><span className="avatar">{person.initials}</span><p><strong>{person.name}</strong><span>{person.position} · {person.attendanceRate}%</span></p><span className="pulse-good">Activo</span></div>)}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
