"use client";

import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import type { TreasuryData } from "@/types/domain";
import { useI18n } from "@/lib/i18n";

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
  const { locale, content } = useI18n();
  return (
    <div className="page-content reports-page">
      <PageHeading eyebrow={locale === "ca" ? "Anàlisi" : "Análisis"} title={locale === "ca" ? "Informes i evolució" : "Informes y evolución"} description={locale === "ca" ? "Exemples visuals i textuals per explorar mètriques. Tot el contingut procedeix de dades fictícies o d’aquest prototip." : "Ejemplos visuales y textuales para explorar métricas. Todo el contenido procede de datos ficticios o de este prototipo."} action={<DemoBadge />} />
      <div className="report-stat-grid"><article><span>{locale === "ca" ? "Assistència mitjana" : "Asistencia media"}</span><strong>87%</strong><small>{locale === "ca" ? "Exemple demo · +4 punts indicatius" : "Ejemplo demo · +4 puntos indicativos"}</small></article><article><span>{locale === "ca" ? "Ingressos / despeses" : "Ingresos / gastos"}</span><strong>{Math.round((treasury.monthlyIncome / treasury.monthlyExpenses) * 100) / 100}x</strong><small>{locale === "ca" ? "Relació calculada amb dades demo" : "Relación calculada con datos demo"}</small></article><article><span>{locale === "ca" ? "Quotes cobrades" : "Cuotas cobradas"}</span><strong>82%</strong><small>{locale === "ca" ? "Exemple demo · no correspon a cobraments reals" : "Ejemplo demo · no corresponde a cobros reales"}</small></article></div>
      <div className="reports-layout">
        <section className="panel report-chart-panel"><div className="panel-heading"><div><p className="panel-eyebrow">{locale === "ca" ? "Darrers 8 mesos · dades demo" : "Últimos 8 meses · datos demo"}</p><h2>{locale === "ca" ? "Evolució econòmica" : "Evolución económica"}</h2></div><div className="chart-legend"><span><i className="income" />{locale === "ca" ? "Ingressos" : "Ingresos"}</span><span><i className="expense" />{locale === "ca" ? "Despeses" : "Gastos"}</span></div></div><div className="line-chart"><div className="chart-guides"><span /><span /><span /><span /></div><svg viewBox="0 0 800 260" preserveAspectRatio="none" aria-label={locale === "ca" ? "Gràfic il·lustratiu; les dades també s’ofereixen en format textual a continuació" : "Gráfico ilustrativo; los datos se ofrecen también en formato de texto debajo"} role="img"><path className="income-area" d="M0 220 C80 190,100 150,160 170 S250 110,320 125 S420 75,480 100 S610 35,680 65 L800 25 L800 260 L0 260Z" /><path className="income-line" d="M0 220 C80 190,100 150,160 170 S250 110,320 125 S420 75,480 100 S610 35,680 65 L800 25" /><path className="expense-line" d="M0 230 C80 210,110 225,160 190 S260 195,320 175 S420 190,480 150 S600 170,680 135 L800 145" /></svg><div className="chart-labels">{trendData.map(({ month }) => <span key={month}>{month}</span>)}</div></div><details><summary>{locale === "ca" ? "Veure les dades del gràfic en text" : "Ver los datos del gráfico en texto"}</summary><dl className="detail-list">{trendData.map((item) => <div key={item.month}><dt>{item.month}</dt><dd>{locale === "ca" ? "Ingressos" : "Ingresos"} {eur.format(item.income)} · {locale === "ca" ? "Despeses" : "Gastos"} {eur.format(item.expenses)}</dd></div>)}</dl></details></section>
        <section className="panel report-budget"><div className="panel-heading"><div><p className="panel-eyebrow">{locale === "ca" ? "Pressupost" : "Presupuesto"}</p><h2>{locale === "ca" ? "Despesa per categoria" : "Gasto por categoría"}</h2></div></div>{treasury.categorySpending.map((item) => <div className="budget-row" key={item.category}><div><span>{content(item.category)}</span><strong>{eur.format(item.amount)}</strong></div><div className="budget-track"><span style={{ width: `${Math.min((item.amount / item.budget) * 100, 100)}%` }} /></div><small>{Math.round((item.amount / item.budget) * 100)}% {locale === "ca" ? "de" : "de"} {eur.format(item.budget)}</small></div>)}</section>
      </div>
      <section className="export-strip"><span className="module-icon"><Icon name="file" size={22} /></span><div><h2>{locale === "ca" ? "Exportació no disponible a la demo" : "Exportación no disponible en la demo"}</h2><p>{locale === "ca" ? "No es genera cap CSV, Excel o PDF. Els valors anteriors són exemples i no representen un informe descarregable ni dades reals." : "No se genera ningún CSV, Excel o PDF. Los valores anteriores son ejemplos y no representan un informe descargable ni datos reales."}</p></div><span className="demo-only-label">{locale === "ca" ? "Sense exportació" : "Sin exportación"}</span></section>
    </div>
  );
}
