import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { TreasuryData } from "@/types/domain";

const eur = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function ReportsView({ treasury }: { treasury: TreasuryData }) {
  return (
    <div className="page-content reports-page">
      <PageHeading eyebrow="Análisis" title="Informes y evolución" description="Visión conjunta de actividad, asistencia y economía para tomar mejores decisiones." action={<DemoBadge />} />
      <div className="report-stat-grid"><article><span>Asistencia media</span><strong>87%</strong><small>+4 puntos este trimestre</small></article><article><span>Ingresos / gastos</span><strong>{Math.round((treasury.monthlyIncome / treasury.monthlyExpenses) * 100) / 100}x</strong><small>Mes de noviembre</small></article><article><span>Cuotas cobradas</span><strong>82%</strong><small>Restan 840 € pendientes</small></article></div>
      <div className="reports-layout">
        <section className="panel report-chart-panel"><div className="panel-heading"><div><p className="panel-eyebrow">Últimos 8 meses</p><h2>Evolución económica</h2></div><div className="chart-legend"><span><i className="income" />Ingresos</span><span><i className="expense" />Gastos</span></div></div><div className="line-chart"><div className="chart-guides"><span /><span /><span /><span /></div><svg viewBox="0 0 800 260" preserveAspectRatio="none" aria-label="Gráfico de evolución de ingresos y gastos" role="img"><path className="income-area" d="M0 220 C80 190,100 150,160 170 S250 110,320 125 S420 75,480 100 S610 35,680 65 L800 25 L800 260 L0 260Z" /><path className="income-line" d="M0 220 C80 190,100 150,160 170 S250 110,320 125 S420 75,480 100 S610 35,680 65 L800 25" /><path className="expense-line" d="M0 230 C80 210,110 225,160 190 S260 195,320 175 S420 190,480 150 S600 170,680 135 L800 145" /></svg><div className="chart-labels">{["May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"].map((month) => <span key={month}>{month}</span>)}</div></div></section>
        <section className="panel report-budget"><div className="panel-heading"><div><p className="panel-eyebrow">Presupuesto</p><h2>Gasto por categoría</h2></div></div>{treasury.categorySpending.map((item) => <div className="budget-row" key={item.category}><div><span>{item.category}</span><strong>{eur.format(item.amount)}</strong></div><div className="budget-track"><span style={{ width: `${Math.min((item.amount / item.budget) * 100, 100)}%` }} /></div><small>{Math.round((item.amount / item.budget) * 100)}% de {eur.format(item.budget)}</small></div>)}</section>
      </div>
      <section className="export-strip"><span className="module-icon"><Icon name="download" size={22} /></span><div><h2>Preparar una exportación</h2><p>Seleccionarás formato y periodo cuando el backend esté conectado.</p></div><div><button className="button button--secondary" type="button">CSV</button><button className="button button--secondary" type="button">Excel</button><button className="button button--primary" type="button">PDF</button></div></section>
    </div>
  );
}
