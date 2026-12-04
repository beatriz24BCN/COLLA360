import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { TreasuryData } from "@/types/domain";

const eur = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const trendData = [
  { month: "May", income: 2_000, expenses: 1_800 },
  { month: "Jun", income: 2_300, expenses: 2_000 },
  { month: "Jul", income: 2_100, expenses: 2_200 },
  { month: "Ago", income: 3_000, expenses: 2_500 },
  { month: "Sep", income: 3_400, expenses: 2_300 },
  { month: "Oct", income: 3_200, expenses: 2_900 },
  { month: "Nov", income: 4_000, expenses: 3_100 },
  { month: "Dic", income: 4_300, expenses: 2_900 },
];

export function ReportsView({ treasury }: { treasury: TreasuryData }) {
  return (
    <div className="page-content reports-page">
      <PageHeading eyebrow="Análisis" title="Informes y evolución" description="Ejemplos visuales y textuales para explorar métricas. Todo el contenido procede de datos ficticios o de este prototipo." action={<DemoBadge />} />
      <div className="report-stat-grid"><article><span>Asistencia media</span><strong>87%</strong><small>Ejemplo demo · +4 puntos indicativos</small></article><article><span>Ingresos / gastos</span><strong>{Math.round((treasury.monthlyIncome / treasury.monthlyExpenses) * 100) / 100}x</strong><small>Relación calculada con datos demo</small></article><article><span>Cuotas cobradas</span><strong>82%</strong><small>Ejemplo demo · no corresponde a cobros reales</small></article></div>
      <div className="reports-layout">
        <section className="panel report-chart-panel"><div className="panel-heading"><div><p className="panel-eyebrow">Últimos 8 meses · datos demo</p><h2>Evolución económica</h2></div><div className="chart-legend"><span><i className="income" />Ingresos</span><span><i className="expense" />Gastos</span></div></div><div className="line-chart"><div className="chart-guides"><span /><span /><span /><span /></div><svg viewBox="0 0 800 260" preserveAspectRatio="none" aria-label="Gráfico ilustrativo; los datos se ofrecen también en formato de texto debajo" role="img"><path className="income-area" d="M0 220 C80 190,100 150,160 170 S250 110,320 125 S420 75,480 100 S610 35,680 65 L800 25 L800 260 L0 260Z" /><path className="income-line" d="M0 220 C80 190,100 150,160 170 S250 110,320 125 S420 75,480 100 S610 35,680 65 L800 25" /><path className="expense-line" d="M0 230 C80 210,110 225,160 190 S260 195,320 175 S420 190,480 150 S600 170,680 135 L800 145" /></svg><div className="chart-labels">{trendData.map(({ month }) => <span key={month}>{month}</span>)}</div></div><details><summary>Ver los datos del gráfico en texto</summary><dl className="detail-list">{trendData.map((item) => <div key={item.month}><dt>{item.month}</dt><dd>Ingresos {eur.format(item.income)} · Gastos {eur.format(item.expenses)}</dd></div>)}</dl></details></section>
        <section className="panel report-budget"><div className="panel-heading"><div><p className="panel-eyebrow">Presupuesto</p><h2>Gasto por categoría</h2></div></div>{treasury.categorySpending.map((item) => <div className="budget-row" key={item.category}><div><span>{item.category}</span><strong>{eur.format(item.amount)}</strong></div><div className="budget-track"><span style={{ width: `${Math.min((item.amount / item.budget) * 100, 100)}%` }} /></div><small>{Math.round((item.amount / item.budget) * 100)}% de {eur.format(item.budget)}</small></div>)}</section>
      </div>
      <section className="export-strip"><span className="module-icon"><Icon name="file" size={22} /></span><div><h2>Exportación no disponible en la demo</h2><p>No se genera ningún CSV, Excel o PDF. Los valores anteriores son ejemplos y no representan un informe descargable ni datos reales.</p></div><span className="demo-only-label">Sin exportación</span></section>
    </div>
  );
}
