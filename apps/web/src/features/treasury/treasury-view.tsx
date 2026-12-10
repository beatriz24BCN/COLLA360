"use client";

import Image from "next/image";
import { useId, useMemo, useState, type FormEvent } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import { useDialog } from "@/lib/use-dialog";
import { useI18n } from "@/lib/i18n";
import type {
  Expense,
  EconomicMovement,
  FeeAssignment,
  TreasuryData,
  TreasuryPayment,
  PaymentAllocation,
} from "@/types/domain";
import {
  expenseStatusLabel,
  feeStatusLabel,
  findDuplicatePayment,
  getPersonalFees,
  getPersonalPayments,
  getTreasurySummary,
  money,
  periodLabel,
} from "./treasury-service";

type Workspace = "member" | "manager";
type MemberTab = "overview" | "fees" | "payments";
type ManagerTab =
  | "summary"
  | "fees"
  | "payments"
  | "expenses"
  | "movements"
  | "reconciliation"
  | "reports"
  | "settings";
type DialogState =
  | { type: "fee"; fee: FeeAssignment }
  | { type: "payment"; payment?: TreasuryPayment }
  | { type: "new-payment" }
  | { type: "expense"; expense: Expense }
  | { type: "new-expense" }
  | { type: "new-fee" }
  | { type: "movement"; movement: EconomicMovement }
  | null;

const managerTabs: Array<[ManagerTab, string, string]> = [
  ["summary", "Resumen", "Resum"],
  ["fees", "Cuotas", "Quotes"],
  ["payments", "Cobros", "Cobraments"],
  ["expenses", "Gastos", "Despeses"],
  ["movements", "Movimientos", "Moviments"],
  ["reconciliation", "Conciliación", "Conciliació"],
  ["reports", "Informes", "Informes"],
  ["settings", "Configuración", "Configuració"],
];

const validSections = new Set([
  "mine",
  "overview",
  "fees",
  "payments",
  "expenses",
  "movements",
  "reconciliation",
  "reports",
  "settings",
]);

export function TreasuryView({
  data: initialData,
  initialSection,
}: {
  data: TreasuryData;
  initialSection?: string;
}) {
  const { locale, t } = useI18n();
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const [data, setData] = useState(initialData);
  const [workspace, setWorkspace] = useState<Workspace>(
    initialSection && initialSection !== "mine" ? "manager" : "member",
  );
  const [memberTab, setMemberTab] = useState<MemberTab>(
    initialSection === "fees" || initialSection === "payments" ? initialSection : "overview",
  );
  const [managerTab, setManagerTab] = useState<ManagerTab>(
    validSections.has(initialSection ?? "") && initialSection !== "mine"
      ? (initialSection === "overview" ? "summary" : (initialSection as ManagerTab))
      : "summary",
  );
  const [dialog, setDialog] = useState<DialogState>(null);
  const [notice, setNotice] = useState("");
  const personalFees = getPersonalFees(data);
  const personalPayments = getPersonalPayments(data);
  function selectWorkspace(next: Workspace) {
    setWorkspace(next);
    setNotice("");
    window.history.replaceState(null, "", next === "member" ? "/tesoreria?seccion=mine" : `/tesoreria?seccion=${managerTab}`);
  }

  function selectManagerTab(tab: ManagerTab) {
    setManagerTab(tab);
    setNotice("");
    window.history.replaceState(null, "", `/tesoreria?seccion=${tab === "summary" ? "overview" : tab}`);
  }

  function updateExpense(
    expense: Expense,
    changes: Partial<Expense>,
    history: string,
    message: string,
  ) {
    const updated = { ...expense, ...changes, history: [...expense.history, history] };
    setData((current) => ({
      ...current,
      expenses: current.expenses.map((item) => (item.id === expense.id ? updated : item)),
    }));
    setDialog({ type: "expense", expense: updated });
    setNotice(message);
  }

  function addPayment(payment: TreasuryPayment, allocations: PaymentAllocation[]) {
    setData((current) => ({
      ...current,
      payments: [{ ...payment, allocationIds: allocations.map((allocation) => allocation.id) }, ...current.payments],
      allocations: [...allocations, ...current.allocations],
    }));
    setDialog(null);
    setNotice(text("Pago añadido localmente. Está pendiente de confirmación y no se ha guardado.", "Pagament afegit localment. Està pendent de confirmació i no s’ha desat."));
  }

  function addExpense(expense: Expense) {
    setData((current) => ({ ...current, expenses: [expense, ...current.expenses] }));
    setDialog(null);
    setNotice(text("Gasto creado localmente como borrador. No se ha guardado.", "Despesa creada localment com a esborrany. No s’ha desat."));
  }

  function addDemoFees(newFees: FeeAssignment[]) {
    setData((current) => ({ ...current, fees: [...current.fees, ...newFees] }));
    setDialog(null);
    setNotice(text("Asignaciones locales creadas. No se han enviado ni guardado.", "Assignacions locals creades. No s’han enviat ni desat."));
  }

  function confirmDemoPayment(payment: TreasuryPayment) {
    const updated: TreasuryPayment = { ...payment, status: "confirmed" };
    setData((current) => ({
      ...current,
      payments: current.payments.map((item) => (item.id === payment.id ? updated : item)),
    }));
    setDialog({ type: "payment", payment: updated });
    setNotice(text("Pago confirmado solo en esta sesión. No se ha generado un movimiento ni se han alterado cuotas.", "Pagament confirmat només en aquesta sessió. No s’ha generat cap moviment ni s’han alterat quotes."));
  }

  return (
    <div className="page-content treasury-page treasury-v2">
      <PageHeading
        eyebrow={text("Gestión económica", "Gestió econòmica")}
        title={t("treasuryTitle")}
        description={
          workspace === "member"
            ? text("Tu situación personal, sin mezclar información interna de la colla.", "La teva situació personal, sense barrejar informació interna de la colla.")
            : text("Una mesa de trabajo para resolver cobros, gastos y conciliaciones pendientes.", "Una taula de treball per resoldre cobraments, despeses i conciliacions pendents.")
        }
        action={<div className="heading-actions"><DemoBadge /><button className="button button--primary" type="button" onClick={() => setDialog({ type: workspace === "member" ? "new-payment" : managerTab === "expenses" ? "new-expense" : managerTab === "fees" ? "new-fee" : "new-payment" })}><Icon name="plus" size={18} />{workspace === "member" ? text("Indicar pago", "Indicar pagament") : managerTab === "expenses" ? text("Nuevo gasto", "Despesa nova") : managerTab === "fees" ? text("Nueva cuota", "Quota nova") : text("Registrar pago", "Registrar pagament")}</button></div>}
      />

      <div className="workspace-switch" role="group" aria-label={text("Experiencia de Tesorería", "Experiència de Tresoreria")}>
        <button type="button" className={workspace === "member" ? "is-active" : ""} aria-pressed={workspace === "member"} onClick={() => selectWorkspace("member")}><Icon name="people" size={17} />{text("Mi situación", "La meva situació")}</button>
        <button type="button" className={workspace === "manager" ? "is-active" : ""} aria-pressed={workspace === "manager"} onClick={() => selectWorkspace("manager")}><Icon name="wallet" size={17} />{text("Gestión de la colla", "Gestió de la colla")}</button>
      </div>

      {workspace === "member" ? (
        <>
          <div className="segmented-tabs treasury-tabs" role="group" aria-label={text("Mi Tesorería", "La meva Tresoreria")}>
            {([
              ["overview", text("Resumen", "Resum")],
              ["fees", text("Mis cuotas", "Les meves quotes")],
              ["payments", text("Pagos y recibos", "Pagaments i rebuts")],
            ] as const).map(([value, label]) => <button type="button" key={value} className={memberTab === value ? "is-active" : ""} aria-pressed={memberTab === value} onClick={() => setMemberTab(value)}>{label}</button>)}
          </div>
          {memberTab === "overview" && <MemberOverview fees={personalFees} payments={personalPayments} locale={locale} onOpenFee={(fee) => setDialog({ type: "fee", fee })} onOpenPayments={() => setMemberTab("payments")} />}
          {memberTab === "fees" && <MemberFees fees={personalFees} locale={locale} onOpen={(fee) => setDialog({ type: "fee", fee })} />}
          {memberTab === "payments" && <PaymentHistory payments={personalPayments} locale={locale} onOpen={(payment) => setDialog({ type: "payment", payment })} personal />}
        </>
      ) : (
        <>
          <div className="segmented-tabs treasury-tabs treasury-tabs--scroll" role="group" aria-label={text("Secciones de Tesorería", "Seccions de Tresoreria")}>
            {managerTabs.map(([value, es, ca]) => <button type="button" key={value} className={managerTab === value ? "is-active" : ""} aria-pressed={managerTab === value} onClick={() => selectManagerTab(value)}>{locale === "ca" ? ca : es}</button>)}
          </div>
          {managerTab === "summary" && <ManagerSummary data={data} locale={locale} onNavigate={selectManagerTab} />}
          {managerTab === "fees" && <FeesManager data={data} locale={locale} onOpen={(fee) => setDialog({ type: "fee", fee })} onNew={() => setDialog({ type: "new-fee" })} />}
          {managerTab === "payments" && <PaymentsManager data={data} locale={locale} onOpen={(payment) => setDialog({ type: "payment", payment })} onNew={() => setDialog({ type: "new-payment" })} />}
          {managerTab === "expenses" && <ExpensesManager data={data} locale={locale} onOpen={(expense) => setDialog({ type: "expense", expense })} onNew={() => setDialog({ type: "new-expense" })} />}
          {managerTab === "movements" && <MovementsView data={data} locale={locale} onOpen={(movement) => setDialog({ type: "movement", movement })} />}
          {managerTab === "reconciliation" && <ReconciliationView data={data} locale={locale} />}
          {managerTab === "reports" && <TreasuryReports data={data} locale={locale} />}
          {managerTab === "settings" && <TreasurySettings locale={locale} />}
        </>
      )}

      {notice && <div className="toast-message" role="status"><Icon name="shield" size={17} />{notice}<button className="icon-button" type="button" onClick={() => setNotice("")} aria-label={text("Cerrar mensaje", "Tancar missatge")}><Icon name="close" size={16} /></button></div>}

      {dialog?.type === "fee" && <FeeDetail fee={dialog.fee} data={data} locale={locale} onClose={() => setDialog(null)} />}
      {dialog?.type === "payment" && dialog.payment && <PaymentDetail payment={dialog.payment} data={data} locale={locale} canConfirm={workspace === "manager"} onClose={() => setDialog(null)} onConfirm={confirmDemoPayment} />}
      {dialog?.type === "new-payment" && <PaymentDialog data={data} locale={locale} onClose={() => setDialog(null)} onSubmit={addPayment} />}
      {dialog?.type === "expense" && <ExpenseDetail expense={dialog.expense} locale={locale} onClose={() => setDialog(null)} onDecision={(expense, status, message) => updateExpense(expense, status === "approved" ? { status: "approved", rejectionReason: undefined } : status === "rejected" ? { status: "rejected", rejectionReason: message } : { status: "changes_requested" }, locale === "ca" ? `Ara · ${expenseStatusLabel(status, locale)} a la demo` : `Ahora · ${expenseStatusLabel(status, locale)} en demo`, text("Cambio local aplicado. No se ha guardado.", "Canvi local aplicat. No s’ha desat."))} onPost={(expense) => updateExpense(expense, { accountingStatus: "posted" }, locale === "ca" ? "Ara · Comptabilitzat a la demo" : "Ahora · Contabilizado en la demo", text("Contabilización simulada. No se ha creado ningún movimiento real.", "Comptabilització simulada. No s’ha creat cap moviment real."))} />}
      {dialog?.type === "new-expense" && <ExpenseDialog locale={locale} onClose={() => setDialog(null)} onSubmit={addExpense} />}
      {dialog?.type === "new-fee" && <FeeDialog data={data} locale={locale} onClose={() => setDialog(null)} onSubmit={addDemoFees} />}
      {dialog?.type === "movement" && <MovementDetail movement={dialog.movement} locale={locale} onClose={() => setDialog(null)} />}
    </div>
  );
}

function MemberOverview({ fees, payments, locale, onOpenFee, onOpenPayments }: { fees: FeeAssignment[]; payments: TreasuryPayment[]; locale: "es" | "ca"; onOpenFee: (fee: FeeAssignment) => void; onOpenPayments: () => void }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const outstanding = fees.reduce((total, fee) => total + fee.outstandingAmount, 0);
  const next = [...fees].filter((fee) => fee.outstandingAmount > 0).sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
  const paid = fees.reduce((total, fee) => total + fee.collectedAmount, 0);
  const pending = payments.filter((payment) => payment.status === "pending_confirmation");
  return (
    <div className="member-treasury-grid">
      <section className="member-balance-card">
        <div><span className="eyebrow">{text("Tu cuenta · Laura Soler", "El teu compte · Laura Soler")}</span><h2>{money(outstanding, locale)}</h2><p>{text("Importe pendiente en datos de demo", "Import pendent en dades demo")}</p></div>
        <span className={`status-pill status-pill--${outstanding ? "pending" : "paid"}`}>{outstanding ? text("Requiere atención", "Requereix atenció") : text("Estás al día", "Estàs al dia")}</span>
        <div className="member-balance-meta"><span><strong>{money(paid, locale)}</strong><small>{text("Pagado", "Pagat")}</small></span><span><strong>{fees.filter((fee) => fee.outstandingAmount).length}</strong><small>{text("Cuotas pendientes", "Quotes pendents")}</small></span></div>
      </section>
      {next && <section className="panel next-deadline-card"><div className="section-icon"><Icon name="calendar" /></div><div><p className="panel-eyebrow">{text("Próximo vencimiento", "Proper venciment")}</p><h2>{demoText(next.concept, locale)} · {periodLabel(next.period, locale)}</h2><p>{text(next.dueDate < "2026-12-10" ? "Venció el" : "Vence el", next.dueDate < "2026-12-10" ? "Va vèncer el" : "Venc el")} {formatDate(next.dueDate, locale)}</p><strong>{money(next.outstandingAmount, locale)}</strong></div><button type="button" className="button button--secondary" onClick={() => onOpenFee(next)}>{text("Ver detalle", "Veure detall")}</button></section>}
      {pending.length > 0 && <button className="personal-alert" type="button" onClick={onOpenPayments}><Icon name="clock" size={20} /><span><strong>{text("Hay un pago pendiente de confirmar", "Hi ha un pagament pendent de confirmar")}</strong><small>{text("Es localmente indicativo; la colla debe revisarlo.", "És localment indicatiu; la colla l’ha de revisar.")}</small></span><Icon name="chevron-right" size={17} /></button>}
      <section className="panel member-fee-list">
        <div className="panel-heading"><div><p className="panel-eyebrow">{text("Tus cuotas", "Les teves quotes")}</p><h2>{text("Pendientes y próximos", "Pendents i propers")}</h2></div></div>
        {fees.map((fee) => <button className="member-fee-row" type="button" key={fee.id} onClick={() => onOpenFee(fee)}><span className="member-fee-main"><strong>{demoText(fee.concept, locale)}</strong><small>{periodLabel(fee.period, locale)} · {text("Vence", "Venc")} {formatDate(fee.dueDate, locale)}</small></span><span><strong>{money(fee.outstandingAmount, locale)}</strong><FeeStatus fee={fee} locale={locale} /></span><Icon name="chevron-right" size={17} /></button>)}
      </section>
      <section className="panel member-help-card"><span className="module-icon"><Icon name="shield" size={20} /></span><div><h2>{text("¿Has hecho una transferencia?", "Has fet una transferència?")}</h2><p>{text("Puedes indicarla para que Tesorería la revise. Este aviso no confirma el pago ni modifica una cuota.", "Pots indicar-la perquè Tresoreria la revisi. Aquest avís no confirma el pagament ni modifica una quota.")}</p></div></section>
    </div>
  );
}

function MemberFees({ fees, locale, onOpen }: { fees: FeeAssignment[]; locale: "es" | "ca"; onOpen: (fee: FeeAssignment) => void }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  return <section className="panel"><div className="panel-heading"><div><p className="panel-eyebrow">{text("Solo información de Laura", "Només informació de la Laura")}</p><h2>{text("Mis cuotas", "Les meves quotes")}</h2></div></div><div className="fee-card-list">{fees.map((fee) => <button type="button" className="fee-card" key={fee.id} onClick={() => onOpen(fee)}><div><span>{periodLabel(fee.period, locale)}</span><h3>{demoText(fee.concept, locale)}</h3><p>{text("Vencimiento", "Venciment")}: {formatDate(fee.dueDate, locale)}</p></div><div className="fee-card-amount"><strong>{money(fee.expectedAmount - fee.exemptAmount, locale)}</strong><FeeStatus fee={fee} locale={locale} /><small>{money(fee.outstandingAmount, locale)} {text("pendiente", "pendent")}</small></div><Icon name="chevron-right" size={17} /></button>)}</div></section>;
}

function ManagerSummary({ data, locale, onNavigate }: { data: TreasuryData; locale: "es" | "ca"; onNavigate: (tab: ManagerTab) => void }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const summary = getTreasurySummary(data);
  const alerts = [
    { label: text("Cuotas vencidas", "Quotes vençudes"), value: money(summary.overdueFees, locale), target: "fees" as ManagerTab, icon: "calendar" as const },
    { label: text("Pagos por confirmar", "Pagaments per confirmar"), value: `${money(summary.pendingConfirmation, locale)}`, target: "payments" as ManagerTab, icon: "clock" as const },
    { label: text("Pagos sin asignar", "Pagaments sense assignar"), value: `${money(summary.unallocatedPayments, locale)}`, target: "payments" as ManagerTab, icon: "wallet" as const },
    { label: text("Gastos en revisión", "Despeses en revisió"), value: `${summary.pendingReviews}`, target: "expenses" as ManagerTab, icon: "file" as const },
    { label: text("Aprobados sin contabilizar", "Aprovats sense comptabilitzar"), value: `${summary.approvedNotPosted}`, target: "expenses" as ManagerTab, icon: "check" as const },
    { label: text("Diferencia por explicar", "Diferència per explicar"), value: money(summary.reconciliationDifference, locale), target: "reconciliation" as ManagerTab, icon: "shield" as const },
  ];
  return <div className="treasury-manager-summary">
    <section className="summary-context"><span><strong>{periodLabel(data.period, locale)}</strong> · {data.currency} · {text("Toda la colla", "Tota la colla")}</span><small>{text("Datos de demostración, no cifras operativas", "Dades de demostració, no xifres operatives")}</small></section>
    <div className="attention-grid">{alerts.map((alert) => <button className="attention-card" type="button" key={alert.label} onClick={() => onNavigate(alert.target)}><span className="module-icon"><Icon name={alert.icon} size={19} /></span><span><small>{alert.label}</small><strong>{alert.value}</strong></span><Icon name="chevron-right" size={16} /></button>)}</div>
    <div className="finance-kpis treasury-kpis">
      <MoneyCard label={text("Saldo contabilizado", "Saldo comptabilitzat")} value={data.accountedBalance} note={text("Solo movimientos contabilizados", "Només moviments comptabilitzats")} locale={locale} icon="wallet" tone="blue" />
      <MoneyCard label={text("Referencia bancaria", "Referència bancària")} value={data.bankBalance} note={text("Saldo de corte del 7 dic", "Saldo de tall del 7 des")} locale={locale} icon="shield" tone="green" />
      <MoneyCard label={text("Cuotas pendientes", "Quotes pendents")} value={summary.outstandingFees} note={text("Obligaciones; no son saldo disponible", "Obligacions; no són saldo disponible")} locale={locale} icon="clock" tone="amber" />
      <MoneyCard label={text("Gastos pendientes", "Despeses pendents")} value={summary.pendingReviews} note={text("Expedientes, no importe", "Expedients, no import")} locale={locale} icon="file" tone="coral" plain />
    </div>
    <div className="treasury-work-grid"><section className="panel"><div className="panel-heading"><div><p className="panel-eyebrow">{text("Actividad", "Activitat")}</p><h2>{text("Movimientos recientes", "Moviments recents")}</h2></div><button className="text-link" type="button" onClick={() => onNavigate("movements")}>{text("Ver todos", "Veure’ls tots")}<Icon name="chevron-right" size={15} /></button></div><div className="activity-list">{data.movements.slice(0, 4).map((movement) => <div key={movement.id}><span className={`movement-direction movement-direction--${movement.direction}`}><Icon name={movement.direction === "income" ? "arrow-down-right" : "arrow-up-right"} size={17} /></span><span><strong>{demoText(movement.concept, locale)}</strong><small>{formatDate(movement.date, locale)}</small></span><strong>{movement.direction === "expense" ? "−" : "+"}{money(movement.amount, locale)}</strong></div>)}</div></section>
      <section className="panel manager-next"><div className="panel-heading"><div><p className="panel-eyebrow">{text("Próxima acción", "Propera acció")}</p><h2>{text("Aclare la diferencia", "Aclareix la diferència")}</h2></div></div><strong className="manager-next-amount">{money(data.reconciliation.difference, locale)}</strong><p>{text("Los datos de demo no contienen partidas suficientes para explicar este importe.", "Les dades de demo no contenen partides suficients per explicar aquest import.")}</p><button className="button button--secondary" type="button" onClick={() => onNavigate("reconciliation")}>{text("Abrir conciliación", "Obrir conciliació")}</button></section></div>
  </div>;
}

function FeesManager({ data, locale, onOpen, onNew }: { data: TreasuryData; locale: "es" | "ca"; onOpen: (fee: FeeAssignment) => void; onNew: () => void }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const fees = useMemo(() => data.fees.filter((fee) => (status === "all" || fee.status === status) && `${fee.member} ${fee.concept} ${fee.period}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())), [data.fees, query, status]);
  return <section className="panel treasury-manager-panel"><div className="panel-heading"><div><p className="panel-eyebrow">{text("Obligaciones individuales", "Obligacions individuals")}</p><h2>{text("Cuotas", "Quotes")}</h2></div><button className="button button--primary" type="button" onClick={onNew}><Icon name="plus" size={17} />{text("Nueva cuota", "Quota nova")}</button></div><div className="filter-toolbar"><label className="search-control"><Icon name="search" size={18} /><span className="sr-only">{text("Buscar cuota", "Cercar quota")}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text("Persona, concepto o período", "Persona, concepte o període")} /></label><select className="standalone-select" value={status} onChange={(event) => setStatus(event.target.value)} aria-label={text("Estado de cuota", "Estat de la quota")}><option value="all">{text("Todos los estados", "Tots els estats")}</option><option value="overdue">{text("Vencidas", "Vençudes")}</option><option value="pending">{text("Pendientes", "Pendents")}</option><option value="partial">{text("Parciales", "Parcials")}</option><option value="paid">{text("Pagadas", "Pagades")}</option><option value="exempt">{text("Exentas", "Exemptes")}</option></select></div><div className="fee-table responsive-table"><table><caption className="sr-only">{text("Cuotas de la colla", "Quotes de la colla")}</caption><thead><tr><th>{text("Persona", "Persona")}</th><th>{text("Concepto", "Concepte")}</th><th>{text("Vence", "Venc")}</th><th>{text("Cobrado", "Cobrat")}</th><th>{text("Pendiente", "Pendent")}</th><th>{text("Estado", "Estat")}</th><th><span className="sr-only">{text("Acción", "Acció")}</span></th></tr></thead><tbody>{fees.map((fee) => <tr key={fee.id}><th scope="row">{fee.member}<small>{periodLabel(fee.period, locale)}</small></th><td data-label={text("Concepto", "Concepte")}>{demoText(fee.concept, locale)}</td><td data-label={text("Vence", "Venc")}>{formatDate(fee.dueDate, locale)}</td><td data-label={text("Cobrado", "Cobrat")}>{money(fee.collectedAmount, locale)}</td><td data-label={text("Pendiente", "Pendent")}><strong>{money(fee.outstandingAmount, locale)}</strong></td><td data-label={text("Estado", "Estat")}><FeeStatus fee={fee} locale={locale} /></td><td><button className="icon-button" type="button" onClick={() => onOpen(fee)} aria-label={`${text("Abrir cuota de", "Obrir quota de")} ${fee.member}`}><Icon name="chevron-right" size={17} /></button></td></tr>)}</tbody></table></div>{!fees.length && <EmptyState locale={locale} title={text("No hay cuotas con esos filtros", "No hi ha quotes amb aquests filtres")} description={text("Prueba otra persona o estado.", "Prova una altra persona o estat.")} />}</section>;
}

function PaymentsManager({ data, locale, onOpen, onNew }: { data: TreasuryData; locale: "es" | "ca"; onOpen: (payment: TreasuryPayment) => void; onNew: () => void }) {
  const [query, setQuery] = useState("");
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const payments = data.payments.filter((payment) => `${payment.member} ${payment.reference} ${payment.method}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  const pending = payments.filter((payment) => payment.status === "pending_confirmation").length;
  const unallocated = payments.filter((payment) => payment.status === "unallocated").length;
  return <section className="panel treasury-manager-panel"><div className="panel-heading"><div><p className="panel-eyebrow">{text("Registro y aplicación", "Registre i aplicació")}</p><h2>{text("Cobros y pagos", "Cobraments i pagaments")}</h2></div><button className="button button--primary" type="button" onClick={onNew}><Icon name="plus" size={17} />{text("Registrar pago", "Registrar pagament")}</button></div><div className="inline-alerts"><span>{pending} {text("por confirmar", "per confirmar")}</span><span>{unallocated} {text("sin asignar", "sense assignar")}</span></div><div className="filter-toolbar"><label className="search-control"><Icon name="search" size={18} /><span className="sr-only">{text("Buscar pago", "Cercar pagament")}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text("Persona, referencia o método", "Persona, referència o mètode")} /></label></div><PaymentHistory payments={payments} locale={locale} onOpen={onOpen} /></section>;
}

function PaymentHistory({ payments, locale, onOpen, personal = false }: { payments: TreasuryPayment[]; locale: "es" | "ca"; onOpen: (payment: TreasuryPayment) => void; personal?: boolean }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  if (!payments.length) return <EmptyState locale={locale} title={text("Aún no hay pagos", "Encara no hi ha pagaments")} description={text("Los pagos aparecerán aquí con su estado de revisión.", "Els pagaments apareixeran aquí amb el seu estat de revisió.")} />;
  return <section className={personal ? "panel" : "payment-history"}>{personal && <div className="panel-heading"><div><p className="panel-eyebrow">{text("Tu historial", "El teu historial")}</p><h2>{text("Pagos y recibos", "Pagaments i rebuts")}</h2></div></div>}<div className="payment-list">{payments.map((payment) => <button className="payment-row" type="button" key={payment.id} onClick={() => onOpen(payment)}><span className={`movement-direction movement-direction--${payment.status === "reversed" ? "expense" : "income"}`}><Icon name="arrow-down-right" size={17} /></span><span><strong>{payment.member}</strong><small>{formatDate(payment.effectiveDate, locale)} · {methodLabel(payment.method, locale)} · {payment.reference}</small></span><span className="payment-row-end"><strong>{money(payment.amount, locale)}</strong><PaymentStatus payment={payment} locale={locale} /></span><Icon name="chevron-right" size={17} /></button>)}</div></section>;
}

function ExpensesManager({ data, locale, onOpen, onNew }: { data: TreasuryData; locale: "es" | "ca"; onOpen: (expense: Expense) => void; onNew: () => void }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const expenses = data.expenses.filter((expense) => (filter === "all" || (filter === "review" ? ["submitted", "pending"].includes(expense.status) : expense.status === filter)) && `${expense.concept} ${expense.provider} ${expense.owner}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  return <section className="panel treasury-manager-panel"><div className="panel-heading"><div><p className="panel-eyebrow">{text("Bandeja de revisión", "Safata de revisió")}</p><h2>{text("Gastos", "Despeses")}</h2></div><button className="button button--primary" type="button" onClick={onNew}><Icon name="plus" size={17} />{text("Nuevo gasto", "Despesa nova")}</button></div><div className="filter-toolbar"><label className="search-control"><Icon name="search" size={18} /><span className="sr-only">{text("Buscar gasto", "Cercar despesa")}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text("Concepto, proveedor o persona", "Concepte, proveïdor o persona")} /></label><select className="standalone-select" value={filter} onChange={(event) => setFilter(event.target.value)} aria-label={text("Estado del gasto", "Estat de la despesa")}><option value="all">{text("Todos", "Tots")}</option><option value="review">{text("En revisión", "En revisió")}</option><option value="draft">{text("Borradores", "Esborranys")}</option><option value="approved">{text("Aprobados", "Aprovats")}</option><option value="rejected">{text("Rechazados", "Rebutjats")}</option></select></div><div className="expense-review-list">{expenses.map((expense) => <button type="button" className="expense-review-card" key={expense.id} onClick={() => onOpen(expense)}><span className="expense-file"><Icon name={expense.hasReceipt ? "paperclip" : "file"} size={18} /></span><span><strong>{demoText(expense.concept, locale)}</strong><small>{expense.provider} · {expense.owner} · {formatDate(expense.date, locale)}</small><span className="expense-state-row"><span className={`status-pill status-pill--${expense.status}`}>{expenseStatusLabel(expense.status, locale)}</span><span className={`accounting-chip accounting-chip--${expense.accountingStatus}`}>{accountingLabel(expense.accountingStatus, locale)}</span></span></span><span className="expense-card-amount">{money(expense.amountCents, locale)}<Icon name="chevron-right" size={17} /></span></button>)}</div>{!expenses.length && <EmptyState locale={locale} title={text("No hay gastos con esos filtros", "No hi ha despeses amb aquests filtres")} description={text("Prueba otro estado o término de búsqueda.", "Prova un altre estat o terme de cerca.")} />}</section>;
}

function MovementsView({ data, locale, onOpen }: { data: TreasuryData; locale: "es" | "ca"; onOpen: (movement: EconomicMovement) => void }) {
  const [direction, setDirection] = useState("all");
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const movements = data.movements.filter((movement) => direction === "all" || movement.direction === direction);
  return <section className="panel"><div className="panel-heading"><div><p className="panel-eyebrow">{periodLabel(data.period, locale)} · {data.currency}</p><h2>{text("Movimientos contabilizados", "Moviments comptabilitzats")}</h2></div><select className="standalone-select" value={direction} onChange={(event) => setDirection(event.target.value)} aria-label={text("Tipo de movimiento", "Tipus de moviment")}><option value="all">{text("Todos", "Tots")}</option><option value="income">{text("Cobros", "Cobraments")}</option><option value="expense">{text("Gastos", "Despeses")}</option></select></div><div className="movement-table responsive-table"><table><thead><tr><th>{text("Fecha", "Data")}</th><th>{text("Concepto", "Concepte")}</th><th>{text("Origen", "Origen")}</th><th>{text("Estado", "Estat")}</th><th>{text("Importe", "Import")}</th><th><span className="sr-only">{text("Acción", "Acció")}</span></th></tr></thead><tbody>{movements.map((movement) => <tr key={movement.id}><td data-label={text("Fecha", "Data")}>{formatDate(movement.date, locale)}</td><th scope="row">{demoText(movement.concept, locale)}</th><td data-label={text("Origen", "Origen")}>{sourceLabel(movement.sourceType, locale)}</td><td data-label={text("Estado", "Estat")}>{movementStatusLabel(movement.status, locale)}</td><td data-label={text("Importe", "Import")}><strong>{movement.direction === "expense" ? "−" : "+"}{money(movement.amount, locale)}</strong></td><td><button className="icon-button" type="button" onClick={() => onOpen(movement)} aria-label={`${text("Abrir movimiento", "Obrir moviment")} ${demoText(movement.concept, locale)}`}><Icon name="chevron-right" size={17} /></button></td></tr>)}</tbody></table></div></section>;
}

function ReconciliationView({ data, locale }: { data: TreasuryData; locale: "es" | "ca" }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const reconciliation = data.reconciliation;
  return <div className="reconciliation-layout"><section className="panel reconciliation-balance"><div className="panel-heading"><div><p className="panel-eyebrow">{demoText(reconciliation.account, locale)} · {formatDate(reconciliation.cutoffDate, locale)}</p><h2>{text("Conciliación abierta", "Conciliació oberta")}</h2></div><span className="status-pill status-pill--pending">{text("Pendiente", "Pendent")}</span></div><dl className="reconciliation-numbers"><div><dt>{text("Saldo contabilizado", "Saldo comptabilitzat")}</dt><dd>{money(reconciliation.accountedBalance, locale)}</dd></div><div><dt>{text("Saldo bancario", "Saldo bancari")}</dt><dd>{money(reconciliation.bankBalance, locale)}</dd></div><div className="difference"><dt>{text("Diferencia", "Diferència")}</dt><dd>{money(reconciliation.difference, locale)}</dd></div></dl><p className="demo-scope-note"><Icon name="shield" size={16} />{text("El saldo no se puede ajustar directamente. Cada diferencia debe relacionarse con un movimiento o una explicación.", "El saldo no es pot ajustar directament. Cada diferència s’ha de relacionar amb un moviment o una explicació.")}</p></section><section className="panel"><div className="panel-heading"><div><p className="panel-eyebrow">{text("Partidas", "Partides")}</p><h2>{text("Qué explica la diferencia", "Què explica la diferència")}</h2></div></div><div className="reconciliation-items">{reconciliation.items.map((item) => <article key={item.id}><span className="module-icon"><Icon name="search" size={19} /></span><div><h3>{demoText(item.label, locale)}</h3><p>{text("Los datos visibles no incluyen suficientes partidas para explicar este importe. No se propone una regularización.", "Les dades visibles no inclouen prou partides per explicar aquest import. No es proposa cap regularització.")}</p><small>{text("Pendiente de explicación", "Pendent d’explicació")}</small></div><strong>{money(item.amount, locale)}</strong></article>)}</div></section></div>;
}

function TreasuryReports({ data, locale }: { data: TreasuryData; locale: "es" | "ca" }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  function exportDemo() {
    const lines = [["tipo", "fecha", "concepto", "importe", "moneda"], ...data.movements.map((movement) => [movement.direction, movement.date, movement.concept, movement.amount, movement.currency])];
    const csv = lines.map((line) => line.map((cell) => `"${String(cell).replaceAll("\"", "\"\"")}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    link.download = "colla360-movimientos-demo.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }
  const reports = [
    [text("Resumen mensual", "Resum mensual"), text("Ingresos, gastos y obligaciones", "Ingressos, despeses i obligacions"), "report"],
    [text("Cuotas", "Quotes"), text("Asignadas, cobradas, vencidas y exentas", "Assignades, cobrades, vençudes i exemptes"), "people"],
    [text("Cobros", "Cobraments"), text("Pagos recibidos, aplicados y pendientes", "Pagaments rebuts, aplicats i pendents"), "wallet"],
    [text("Gastos", "Despeses"), text("Revisión, aprobación y contabilización", "Revisió, aprovació i comptabilització"), "file"],
    [text("Conciliaciones", "Conciliacions"), text("Partidas explicadas y diferencias", "Partides explicades i diferències"), "shield"],
  ] as const;
  return <><div className="report-menu-grid">{reports.map(([title, description, icon]) => <article className="report-option" key={title}><span className="module-icon"><Icon name={icon} size={21} /></span><h2>{title}</h2><p>{description}</p><small>{periodLabel(data.period, locale)} · {data.currency}</small></article>)}</div><section className="export-strip"><span className="module-icon"><Icon name="download" size={21} /></span><div><h2>{text("Exportación local de demostración", "Exportació local de demostració")}</h2><p>{text("Descarga un CSV generado en el navegador. No se envía ni recupera información del servidor.", "Descarrega un CSV generat al navegador. No s’envia ni recupera informació del servidor.")}</p></div><button className="button button--secondary" type="button" onClick={exportDemo}>{text("Descargar CSV demo", "Descarregar CSV demo")}</button></section></>;
}

function TreasurySettings({ locale }: { locale: "es" | "ca" }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  return <div className="settings-treasury-grid"><section className="panel"><div className="panel-heading"><div><p className="panel-eyebrow">{text("Permisos", "Permisos")}</p><h2>{text("Roles de demostración", "Rols de demostració")}</h2></div><span className="demo-only-label">{text("No autorizan", "No autoritzen")}</span></div><ul className="settings-role-list"><li><strong>{text("Miembro", "Membre")}</strong><span>{text("Solo su situación y pagos", "Només la seva situació i pagaments")}</span></li><li><strong>{text("Responsable económico", "Responsable econòmic")}</strong><span>{text("Vista operativa de demostración", "Vista operativa de demostració")}</span></li><li><strong>{text("Aprobador", "Aprovador")}</strong><span>{text("Revisión; sin decisión de negocio aprobada", "Revisió; sense decisió de negoci aprovada")}</span></li><li><strong>{text("Administrador", "Administrador")}</strong><span>{text("Configuración, pendiente de permisos definitivos", "Configuració, pendent de permisos definitius")}</span></li></ul></section><section className="panel"><div className="panel-heading"><div><p className="panel-eyebrow">{text("Decisiones pendientes", "Decisions pendents")}</p><h2>{text("Opciones bloqueadas", "Opcions bloquejades")}</h2></div></div><div className="locked-setting"><Icon name="lock" size={18} /><span><strong>{text("Modelo contable", "Model comptable")}</strong><small>{text("No se define una contabilización automática.", "No es defineix una comptabilització automàtica.")}</small></span></div><div className="locked-setting"><Icon name="lock" size={18} /><span><strong>{text("Pagos automáticos y remesas", "Pagaments automàtics i remeses")}</strong><small>{text("Requieren una decisión de producto e integración.", "Requereixen una decisió de producte i integració.")}</small></span></div><div className="locked-setting"><Icon name="lock" size={18} /><span><strong>{text("Separación de funciones", "Separació de funcions")}</strong><small>{text("Se validará en servidor; la vista no concede permisos.", "Es validarà al servidor; la vista no concedeix permisos.")}</small></span></div></section></div>;
}

function FeeDetail({ fee, data, locale, onClose }: { fee: FeeAssignment; data: TreasuryData; locale: "es" | "ca"; onClose: () => void }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const dialogRef = useDialog<HTMLElement>(onClose);
  const allocations = data.allocations.filter((allocation) => allocation.feeAssignmentId === fee.id);
  return <ModalShell dialogRef={dialogRef} className="drawer" titleId="fee-detail-title" onClose={onClose}><div className="drawer-header"><div><span className="eyebrow">{fee.member} · {periodLabel(fee.period, locale)}</span><h2 id="fee-detail-title">{demoText(fee.concept, locale)}</h2></div><CloseButton onClose={onClose} label={text("Cerrar cuota", "Tancar quota")} /></div><div className="drawer-amount"><strong>{money(fee.outstandingAmount, locale)}</strong><FeeStatus fee={fee} locale={locale} /></div><p className="drawer-intro">{text("Saldo pendiente de esta asignación. Las cuotas son obligaciones; no son movimientos de dinero.", "Saldo pendent d’aquesta assignació. Les quotes són obligacions; no són moviments de diners.")}</p><dl className="detail-list"><div><dt>{text("Importe de cuota", "Import de quota")}</dt><dd>{money(fee.expectedAmount, locale)}</dd></div><div><dt>{text("Exento", "Exempt")}</dt><dd>{money(fee.exemptAmount, locale)}</dd></div><div><dt>{text("Recibido y aplicado", "Rebut i aplicat")}</dt><dd>{money(fee.collectedAmount, locale)}</dd></div><div><dt>{text("Pendiente", "Pendent")}</dt><dd>{money(fee.outstandingAmount, locale)}</dd></div><div><dt>{text("Vencimiento", "Venciment")}</dt><dd>{formatDate(fee.dueDate, locale)}</dd></div></dl><section className="history-block"><h3>{text("Pagos aplicados", "Pagaments aplicats")}</h3>{allocations.length ? <ol>{allocations.map((allocation) => <li key={allocation.id}><span>✓</span>{money(allocation.amount, locale)} · {data.payments.find((payment) => payment.id === allocation.paymentId)?.reference}</li>)}</ol> : <p>{text("No hay pagos aplicados a esta cuota.", "No hi ha pagaments aplicats a aquesta quota.")}</p>}</section>{fee.receiptAvailable && <button className="button button--secondary" type="button" onClick={() => undefined}><Icon name="file" size={17} />{text("Recibo de demostración no descargable", "Rebut de demostració no descarregable")}</button>}<div className="drawer-footer"><button className="button button--secondary" type="button" onClick={onClose}>{text("Cerrar", "Tancar")}</button></div></ModalShell>;
}

function PaymentDetail({ payment, data, locale, canConfirm, onClose, onConfirm }: { payment: TreasuryPayment; data: TreasuryData; locale: "es" | "ca"; canConfirm: boolean; onClose: () => void; onConfirm: (payment: TreasuryPayment) => void }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const dialogRef = useDialog<HTMLElement>(onClose);
  const allocations = data.allocations.filter((allocation) => allocation.paymentId === payment.id);
  const assigned = allocations.reduce((total, allocation) => total + allocation.amount, 0);
  return <ModalShell dialogRef={dialogRef} className="drawer" titleId="payment-detail-title" onClose={onClose}><div className="drawer-header"><div><span className="eyebrow">{payment.reference}</span><h2 id="payment-detail-title">{text("Detalle del pago", "Detall del pagament")}</h2></div><CloseButton onClose={onClose} label={text("Cerrar pago", "Tancar pagament")} /></div><div className="drawer-amount"><strong>{money(payment.amount, locale)}</strong><PaymentStatus payment={payment} locale={locale} /></div><dl className="detail-list"><div><dt>{text("Persona", "Persona")}</dt><dd>{payment.member}</dd></div><div><dt>{text("Fecha efectiva", "Data efectiva")}</dt><dd>{formatDate(payment.effectiveDate, locale)}</dd></div><div><dt>{text("Método", "Mètode")}</dt><dd>{methodLabel(payment.method, locale)}</dd></div><div><dt>{text("Cuenta", "Compte")}</dt><dd>{demoText(payment.account, locale)}</dd></div><div><dt>{text("Aplicado", "Aplicat")}</dt><dd>{money(assigned, locale)}</dd></div><div><dt>{text("Sin asignar", "Sense assignar")}</dt><dd>{money(payment.amount - assigned, locale)}</dd></div></dl>{payment.status === "pending_confirmation" && <div className="pending-box"><Icon name="clock" size={18} /><div><p>{text("Este pago está pendiente de revisión. La confirmación demo no altera cuotas ni genera movimientos.", "Aquest pagament està pendent de revisió. La confirmació demo no altera quotes ni genera moviments.")}</p>{canConfirm && <button className="button button--primary" type="button" onClick={() => onConfirm(payment)}>{text("Confirmar en demo", "Confirmar en demo")}</button>}</div></div>}{payment.status === "unallocated" && <div className="pending-box"><Icon name="wallet" size={18} /><p>{text("Pago confirmado pero sin cuota asignada. La aplicación real requerirá una revisión independiente.", "Pagament confirmat però sense quota assignada. L’aplicació real requerirà una revisió independent.")}</p></div>}<section className="history-block"><h3>{text("Aplicaciones", "Aplicacions")}</h3>{allocations.length ? <ol>{allocations.map((allocation) => <li key={allocation.id}><span>✓</span>{demoText(data.fees.find((fee) => fee.id === allocation.feeAssignmentId)?.concept ?? "", locale)} · {money(allocation.amount, locale)}</li>)}</ol> : <p>{text("Este importe todavía no se ha aplicado.", "Aquest import encara no s’ha aplicat.")}</p>}</section><div className="drawer-footer"><button className="button button--secondary" type="button" onClick={onClose}>{text("Cerrar", "Tancar")}</button></div></ModalShell>;
}

function ExpenseDetail({ expense, locale, onClose, onDecision, onPost }: { expense: Expense; locale: "es" | "ca"; onClose: () => void; onDecision: (expense: Expense, status: "approved" | "rejected" | "changes_requested", message: string) => void; onPost: (expense: Expense) => void }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const dialogRef = useDialog<HTMLElement>(onClose);
  const [reason, setReason] = useState("");
  const [action, setAction] = useState<"approve" | "reject" | "changes" | null>(null);
  const [error, setError] = useState("");
  const canReview = ["pending", "submitted"].includes(expense.status);
  function confirm() {
    if (action !== "approve" && reason.trim().length < 3) {
      setError(text("Escribe un motivo de al menos 3 caracteres.", "Escriu un motiu d’almenys 3 caràcters."));
      return;
    }
    onDecision(expense, action === "approve" ? "approved" : action === "reject" ? "rejected" : "changes_requested", reason.trim());
    setAction(null);
    setReason("");
    setError("");
  }
  return <ModalShell dialogRef={dialogRef} className="drawer" titleId="expense-detail-title" onClose={onClose}><div className="drawer-header"><div><span className="eyebrow">{expense.reference}</span><h2 id="expense-detail-title">{demoText(expense.concept, locale)}</h2></div><CloseButton onClose={onClose} label={text("Cerrar gasto", "Tancar despesa")} /></div><div className="drawer-amount"><strong>{money(expense.amountCents, locale)}</strong><span className={`status-pill status-pill--${expense.status}`}>{expenseStatusLabel(expense.status, locale)}</span></div><div className="dual-status-line"><span><small>{text("Revisión", "Revisió")}</small><strong>{expenseStatusLabel(expense.status, locale)}</strong></span><Icon name="chevron-right" size={15} /><span><small>{text("Contabilización", "Comptabilització")}</small><strong>{accountingLabel(expense.accountingStatus, locale)}</strong></span></div>{expense.rejectionReason && <div className="rejection-box"><strong>{text("Motivo", "Motiu")}</strong><p>{demoText(expense.rejectionReason, locale)}</p></div>}<dl className="detail-list"><div><dt>{text("Fecha", "Data")}</dt><dd>{formatDate(expense.date, locale)}</dd></div><div><dt>{text("Proveedor", "Proveïdor")}</dt><dd>{expense.provider}</dd></div><div><dt>{text("Categoría", "Categoria")}</dt><dd>{demoText(expense.category, locale)}</dd></div><div><dt>{text("Presentado por", "Presentat per")}</dt><dd>{expense.owner}</dd></div><div><dt>{text("Cuenta prevista", "Compte previst")}</dt><dd>{demoText(expense.account, locale)}</dd></div><div><dt>{text("Justificante", "Justificant")}</dt><dd>{expense.hasReceipt ? expense.receiptName : text("Pendiente", "Pendent")}</dd></div></dl><div className="expense-description"><h3>{text("Descripción", "Descripció")}</h3><p>{demoText(expense.description, locale)}</p></div>{action && <div className="approval-confirmation"><label htmlFor="decision-reason">{action === "approve" ? text("Comentario opcional", "Comentari opcional") : text("Motivo", "Motiu")}</label><textarea id="decision-reason" value={reason} onChange={(event) => { setReason(event.target.value); setError(""); }} rows={3} /><p className="field-error" role={error ? "alert" : undefined}>{error}</p><div className="approval-buttons"><button className="button button--secondary" type="button" onClick={() => setAction(null)}>{text("Cancelar", "Cancel·lar")}</button><button className={`button ${action === "reject" ? "button--danger" : "button--primary"}`} type="button" onClick={confirm}>{text("Confirmar demo", "Confirmar demo")}</button></div></div>}{canReview && !action && <div className="approval-actions"><div><p className="eyebrow">{text("Decisión local", "Decisió local")}</p><h3>{text("Revisar gasto", "Revisar despesa")}</h3><p>{text("Solo cambia el estado en esta sesión de demostración.", "Només canvia l’estat en aquesta sessió de demostració.")}</p></div><div className="approval-buttons"><button className="button button--secondary" type="button" onClick={() => setAction("changes")}>{text("Solicitar cambios", "Demanar canvis")}</button><button className="button button--danger button--reject" type="button" onClick={() => setAction("reject")}>{text("Rechazar", "Rebutjar")}</button><button className="button button--primary" type="button" onClick={() => setAction("approve")}>{text("Aprobar demo", "Aprovar demo")}</button></div></div>}{expense.status === "approved" && expense.accountingStatus === "not_posted" && <div className="pending-box"><Icon name="shield" size={18} /><div><p>{text("El gasto está aprobado, pero no contabilizado.", "La despesa està aprovada, però no comptabilitzada.")}</p><button className="button button--secondary" type="button" onClick={() => onPost(expense)}>{text("Simular contabilización", "Simular comptabilització")}</button></div></div>}<div className="history-block"><h3>{text("Historial", "Historial")}</h3><ol>{expense.history.map((item, index) => <li key={`${item}-${index}`}><span>{index + 1}</span>{demoText(item, locale)}</li>)}</ol></div><div className="drawer-footer"><button className="button button--secondary" type="button" onClick={onClose}>{text("Cerrar", "Tancar")}</button></div></ModalShell>;
}

function PaymentDialog({ data, locale, onClose, onSubmit }: { data: TreasuryData; locale: "es" | "ca"; onClose: () => void; onSubmit: (payment: TreasuryPayment, allocations: PaymentAllocation[]) => void }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const dialogRef = useDialog<HTMLElement>(onClose);
  const formId = useId();
  const [memberId, setMemberId] = useState("member-demo");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("2026-12-10");
  const [method, setMethod] = useState<TreasuryPayment["method"]>("transfer");
  const [reference, setReference] = useState("");
  const [feeIds, setFeeIds] = useState<string[]>([]);
  const [error, setError] = useState("");
  const members = Array.from(new Map(data.fees.map((fee) => [fee.memberId, fee.member])).entries());
  const memberFees = data.fees.filter((fee) => fee.memberId === memberId && fee.outstandingAmount > 0);
  const amountCents = Math.round(Number(amount.replace(",", ".")) * 100);
  const selectedTotal = memberFees.filter((fee) => feeIds.includes(fee.id)).reduce((total, fee) => total + fee.outstandingAmount, 0);
  const duplicate = Number.isFinite(amountCents) && amountCents > 0 ? findDuplicatePayment(data.payments, { memberId, amount: amountCents, effectiveDate: date, reference }) : undefined;
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!Number.isFinite(amountCents) || amountCents <= 0) return setError(text("El importe debe ser mayor que cero.", "L’import ha de ser superior a zero."));
    if (duplicate) return setError(text("Existe un pago demo parecido. Revisa importe, fecha y referencia antes de continuar.", "Hi ha un pagament demo semblant. Revisa import, data i referència abans de continuar."));
    const member = members.find(([id]) => id === memberId)?.[1] ?? "Miembro demo";
    const paymentId = `payment-demo-${formId}`;
    let remaining = amountCents;
    const allocations = memberFees
      .filter((fee) => feeIds.includes(fee.id))
      .map((fee, index) => {
        const applied = Math.max(0, Math.min(fee.outstandingAmount, remaining));
        remaining -= applied;
        return { id: `allocation-demo-${paymentId}-${index}`, paymentId, feeAssignmentId: fee.id, amount: applied };
      })
      .filter((allocation) => allocation.amount > 0);
    onSubmit({ id: paymentId, memberId, member, amount: amountCents, currency: "EUR", effectiveDate: date, method, reference: reference.trim() || `LOCAL-${formId.replaceAll(/[^a-z0-9]/gi, "").slice(-6)}`, account: method === "cash" ? "Caja" : "Cuenta corriente principal", status: "pending_confirmation", allocationIds: [], hasReceipt: false }, allocations);
  }
  return <ModalShell dialogRef={dialogRef} className="expense-modal" titleId="payment-form-title" onClose={onClose}><div className="drawer-header"><div><span className="eyebrow">{text("Solo demostración", "Només demostració")}</span><h2 id="payment-form-title">{text("Registrar pago", "Registrar pagament")}</h2></div><CloseButton onClose={onClose} label={text("Cerrar formulario", "Tancar formulari")} /></div><form className="expense-form" onSubmit={submit}><p>{text("El pago quedará pendiente de confirmación y no modificará ninguna cuota.", "El pagament quedarà pendent de confirmació i no modificarà cap quota.")}</p>{error && <p className="form-error-summary" role="alert">{error}</p>}<div className="form-row"><label htmlFor="payment-member"><span>{text("Persona", "Persona")}</span><select id="payment-member" value={memberId} onChange={(event) => { setMemberId(event.target.value); setFeeIds([]); }}>{members.map(([id, name]) => <option value={id} key={id}>{name}</option>)}</select></label><label htmlFor="payment-amount"><span>{text("Importe", "Import")} *</span><input id="payment-amount" type="text" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0,00" /></label></div><div className="form-row"><label htmlFor="payment-date"><span>{text("Fecha efectiva", "Data efectiva")}</span><input id="payment-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label><label htmlFor="payment-method"><span>{text("Método", "Mètode")}</span><select id="payment-method" value={method} onChange={(event) => setMethod(event.target.value as TreasuryPayment["method"])}><option value="transfer">{text("Transferencia", "Transferència")}</option><option value="cash">{text("Efectivo", "Efectiu")}</option><option value="card">{text("Tarjeta externa", "Targeta externa")}</option><option value="other">{text("Otro", "Altre")}</option></select></label></div><label htmlFor="payment-reference"><span>{text("Referencia", "Referència")}</span><input id="payment-reference" value={reference} onChange={(event) => setReference(event.target.value)} placeholder={text("Transferencia, recibo o nota", "Transferència, rebut o nota")} /></label><fieldset className="allocation-picker"><legend>{text("Aplicar a cuotas · opcional en demo", "Aplicar a quotes · opcional a la demo")}</legend>{memberFees.length ? memberFees.map((fee) => <label key={fee.id}><input type="checkbox" checked={feeIds.includes(fee.id)} onChange={() => setFeeIds((current) => current.includes(fee.id) ? current.filter((id) => id !== fee.id) : [...current, fee.id])} /><span><strong>{demoText(fee.concept, locale)} · {periodLabel(fee.period, locale)}</strong><small>{money(fee.outstandingAmount, locale)} {text("pendiente", "pendent")}</small></span></label>) : <p>{text("Esta persona no tiene cuotas pendientes en la demo.", "Aquesta persona no té quotes pendents a la demo.")}</p>}</fieldset>{feeIds.length > 0 && <p className="allocation-summary">{text("Cuotas seleccionadas", "Quotes seleccionades")}: {money(selectedTotal, locale)}. {text("La aplicación queda indicada, no confirmada.", "L’aplicació queda indicada, no confirmada.")}</p>}<div className="drawer-footer"><button className="button button--secondary" type="button" onClick={onClose}>{text("Cancelar", "Cancel·lar")}</button><button className="button button--primary" type="submit">{text("Añadir pago demo", "Afegir pagament demo")}</button></div></form></ModalShell>;
}

function ExpenseDialog({ locale, onClose, onSubmit }: { locale: "es" | "ca"; onClose: () => void; onSubmit: (expense: Expense) => void }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const dialogRef = useDialog<HTMLElement>(onClose);
  const formId = useId();
  const [step, setStep] = useState(1);
  const [concept, setConcept] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("2026-12-10");
  const [category, setCategory] = useState("Material");
  const [provider, setProvider] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  function selectFile(selected: File | null) {
    if (preview) URL.revokeObjectURL(preview);
    setFile(selected);
    setPreview(selected && (selected.type.startsWith("image/") || selected.type === "application/pdf") ? URL.createObjectURL(selected) : "");
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    const amountCents = Math.round(Number(amount.replace(",", ".")) * 100);
    if (!concept.trim() || !Number.isFinite(amountCents) || amountCents <= 0) return setError(text("Indica un concepto y un importe mayor que cero.", "Indica un concepte i un import superior a zero."));
    if (step === 1) { setStep(2); setError(""); return; }
    if (!provider.trim()) return setError(text("Indica el proveedor.", "Indica el proveïdor."));
    onSubmit({ id: `expense-demo-${formId}`, reference: `G-DEMO-${formId.replaceAll(/[^a-z0-9]/gi, "").slice(-4)}`, concept: concept.trim(), description: description.trim() || text("Gasto de demostración", "Despesa de demostració"), amountCents, date, category, provider: provider.trim(), owner: "Laura Soler", ownerId: "member-demo", account: "Cuenta corriente principal", activity: "", status: "draft", accountingStatus: "not_posted", hasReceipt: Boolean(file), receiptName: file?.name, history: ["Ahora · Borrador creado localmente"] });
  }
  return <ModalShell dialogRef={dialogRef} className="expense-modal" titleId="new-expense-title" onClose={onClose}><div className="drawer-header"><div><span className="eyebrow">{text("Captura móvil · Paso", "Captura mòbil · Pas")} {step} / 2</span><h2 id="new-expense-title">{text("Nuevo gasto", "Despesa nova")}</h2></div><CloseButton onClose={onClose} label={text("Cerrar gasto", "Tancar despesa")} /></div><form className="expense-form" onSubmit={submit}>{error && <p className="form-error-summary" role="alert">{error}</p>}{step === 1 ? <><label htmlFor="expense-concept"><span>{text("Concepto", "Concepte")} *</span><input id="expense-concept" value={concept} onChange={(event) => setConcept(event.target.value)} placeholder={text("Ej. Material para el ensayo", "P. ex. Material per a l’assaig")} /></label><div className="form-row"><label htmlFor="expense-amount"><span>{text("Importe", "Import")} *</span><input id="expense-amount" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0,00" /></label><label htmlFor="expense-date"><span>{text("Fecha", "Data")}</span><input id="expense-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label></div><label className="upload-field" htmlFor="expense-file"><Icon name="paperclip" size={20} /><span><strong>{file ? text("Cambiar justificante", "Canviar justificant") : text("Fotografía o documento", "Fotografia o document")}</strong><small>{text("Vista previa local; no se sube", "Vista prèvia local; no es puja")}</small></span><input className="file-input" id="expense-file" type="file" accept=".pdf,image/jpeg,image/png" onChange={(event) => selectFile(event.target.files?.[0] ?? null)} /></label>{preview && <div className="attachment-preview">{file?.type.startsWith("image/") ? <Image src={preview} alt={text("Vista previa del justificante", "Vista prèvia del justificant")} width={320} height={220} unoptimized /> : <iframe src={preview} title={text("Vista previa PDF", "Vista prèvia PDF")} />}<div><strong>{file?.name}</strong><small>{text("Solo en este navegador", "Només en aquest navegador")}</small></div></div>}</> : <><div className="expense-review-summary"><span><small>{text("Concepto", "Concepte")}</small><strong>{concept}</strong></span><span><small>{text("Importe", "Import")}</small><strong>{money(Math.round(Number(amount.replace(",", ".")) * 100), locale)}</strong></span><span><small>{text("Justificante", "Justificant")}</small><strong>{file?.name ?? text("Opcional", "Opcional")}</strong></span></div><div className="form-row"><label htmlFor="expense-provider"><span>{text("Proveedor", "Proveïdor")} *</span><input id="expense-provider" value={provider} onChange={(event) => setProvider(event.target.value)} /></label><label htmlFor="expense-category"><span>{text("Categoría", "Categoria")}</span><select id="expense-category" value={category} onChange={(event) => setCategory(event.target.value)}><option>Material</option><option>{text("Actuaciones", "Actuacions")}</option><option>{text("Instalaciones", "Instal·lacions")}</option><option>{text("Comunicación", "Comunicació")}</option></select></label></div><label htmlFor="expense-description"><span>{text("Descripción", "Descripció")}</span><textarea id="expense-description" rows={3} value={description} onChange={(event) => setDescription(event.target.value)} /></label><p className="demo-scope-note">{text("Se creará un borrador local. No se presentará, aprobará ni contabilizará.", "Es crearà un esborrany local. No es presentarà, aprovarà ni comptabilitzarà.")}</p></>}<div className="drawer-footer">{step === 2 && <button className="button button--secondary" type="button" onClick={() => setStep(1)}>{text("Atrás", "Enrere")}</button>}<button className="button button--secondary" type="button" onClick={onClose}>{text("Cancelar", "Cancel·lar")}</button><button className="button button--primary" type="submit">{step === 1 ? text("Continuar", "Continuar") : text("Crear borrador demo", "Crear esborrany demo")}</button></div></form></ModalShell>;
}

function FeeDialog({ data, locale, onClose, onSubmit }: { data: TreasuryData; locale: "es" | "ca"; onClose: () => void; onSubmit: (fees: FeeAssignment[]) => void }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const dialogRef = useDialog<HTMLElement>(onClose);
  const formId = useId();
  const [concept, setConcept] = useState(text("Cuota mensual", "Quota mensual"));
  const [amount, setAmount] = useState("24,00");
  const [period, setPeriod] = useState("2026-12");
  const [step, setStep] = useState(1);
  const amountCents = Math.round(Number(amount.replace(",", ".")) * 100);
  const members = Array.from(new Map(data.fees.map((fee) => [fee.memberId, fee.member])).entries());
  const duplicates = members.filter(([memberId]) => data.fees.some((fee) => fee.memberId === memberId && demoText(fee.concept, locale).toLocaleLowerCase() === concept.toLocaleLowerCase() && fee.period === period));
  const eligible = members.filter(([memberId]) => !duplicates.some(([duplicateId]) => duplicateId === memberId));
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!concept.trim() || !Number.isFinite(amountCents) || amountCents <= 0) return;
    if (step === 1) return setStep(2);
    onSubmit(eligible.map(([memberId, member]) => ({ id: `fee-demo-${memberId}-${formId}`, definitionId: `definition-demo-${formId}`, memberId, member, concept: concept.trim(), period, expectedAmount: amountCents, exemptAmount: 0, collectedAmount: 0, outstandingAmount: amountCents, dueDate: `${period}-15`, status: "pending", receiptAvailable: false })));
  }
  return <ModalShell dialogRef={dialogRef} className="expense-modal" titleId="new-fee-title" onClose={onClose}><div className="drawer-header"><div><span className="eyebrow">{text("Solo local", "Només local")} · {text("Paso", "Pas")} {step} / 2</span><h2 id="new-fee-title">{text("Crear cuota", "Crear quota")}</h2></div><CloseButton onClose={onClose} label={text("Cerrar cuota", "Tancar quota")} /></div><form className="expense-form" onSubmit={submit}>{step === 1 ? <><label htmlFor="fee-concept"><span>{text("Concepto", "Concepte")}</span><input id="fee-concept" value={concept} onChange={(event) => setConcept(event.target.value)} /></label><div className="form-row"><label htmlFor="fee-amount"><span>{text("Importe por persona", "Import per persona")}</span><input id="fee-amount" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} /></label><label htmlFor="fee-period"><span>{text("Período", "Període")}</span><input id="fee-period" type="month" value={period} onChange={(event) => setPeriod(event.target.value)} /></label></div><p className="demo-scope-note">{text("La definición se asignará a las personas disponibles en la demo. No se enviará ningún aviso.", "La definició s’assignarà a les persones disponibles a la demo. No s’enviarà cap avís.")}</p></> : <section className="assignment-preview"><h3>{text("Previsualización antes de asignar", "Vista prèvia abans d’assignar")}</h3><dl className="reconciliation-numbers"><div><dt>{text("Asignaciones nuevas", "Assignacions noves")}</dt><dd>{eligible.length}</dd></div><div><dt>{text("Total", "Total")}</dt><dd>{money(eligible.length * amountCents, locale)}</dd></div><div><dt>{text("Posibles duplicados excluidos", "Possibles duplicats exclosos")}</dt><dd>{duplicates.length}</dd></div></dl>{duplicates.length > 0 && <div className="pending-box"><Icon name="shield" size={17} /><p>{text("Se detectan personas con una cuota del mismo concepto y período. Quedan fuera de la previsualización.", "Es detecten persones amb una quota del mateix concepte i període. Queden fora de la vista prèvia.")}</p></div>}<ul className="assignment-people">{eligible.map(([id, member]) => <li key={id}><span>{member}</span><strong>{money(amountCents, locale)}</strong></li>)}</ul></section>}<div className="drawer-footer">{step === 2 && <button className="button button--secondary" type="button" onClick={() => setStep(1)}>{text("Atrás", "Enrere")}</button>}<button className="button button--secondary" type="button" onClick={onClose}>{text("Cancelar", "Cancel·lar")}</button><button className="button button--primary" type="submit" disabled={step === 2 && eligible.length === 0}>{step === 1 ? text("Previsualizar", "Previsualitzar") : text("Crear en local", "Crear en local")}</button></div></form></ModalShell>;
}

function MovementDetail({ movement, locale, onClose }: { movement: EconomicMovement; locale: "es" | "ca"; onClose: () => void }) {
  const text = (es: string, ca: string) => (locale === "ca" ? ca : es);
  const dialogRef = useDialog<HTMLElement>(onClose);
  return <ModalShell dialogRef={dialogRef} className="drawer" titleId="movement-detail-title" onClose={onClose}><div className="drawer-header"><div><span className="eyebrow">{formatDate(movement.date, locale)}</span><h2 id="movement-detail-title">{demoText(movement.concept, locale)}</h2></div><CloseButton onClose={onClose} label={text("Cerrar movimiento", "Tancar moviment")} /></div><div className="drawer-amount"><strong>{movement.direction === "expense" ? "−" : "+"}{money(movement.amount, locale)}</strong><span className="status-pill">{movementStatusLabel(movement.status, locale)}</span></div><dl className="detail-list"><div><dt>{text("Dirección", "Direcció")}</dt><dd>{movement.direction === "income" ? text("Cobro", "Cobraments") : text("Gasto", "Despesa")}</dd></div><div><dt>{text("Origen", "Origen")}</dt><dd>{sourceLabel(movement.sourceType, locale)}</dd></div><div><dt>{text("Referencia", "Referència")}</dt><dd>{movement.sourceId ?? "—"}</dd></div><div><dt>{text("Moneda", "Moneda")}</dt><dd>{movement.currency}</dd></div></dl><p className="demo-scope-note">{text("Movimiento de demostración enlazado conceptualmente con su origen.", "Moviment de demostració relacionat conceptualment amb el seu origen.")}</p><div className="drawer-footer"><button className="button button--secondary" type="button" onClick={onClose}>{text("Cerrar", "Tancar")}</button></div></ModalShell>;
}

function ModalShell({ dialogRef, className, titleId, onClose, children }: { dialogRef: React.RefObject<HTMLElement | null>; className: string; titleId: string; onClose: () => void; children: React.ReactNode }) {
  return <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}><section ref={dialogRef} className={className} role="dialog" aria-modal="true" aria-labelledby={titleId} onMouseDown={(event) => event.stopPropagation()} tabIndex={-1}>{children}</section></div>;
}

function MoneyCard({ label, value, note, locale, icon, tone, plain = false }: { label: string; value: number; note: string; locale: "es" | "ca"; icon: "wallet" | "shield" | "clock" | "file"; tone: string; plain?: boolean }) {
  return <article className="finance-card"><span className={`stat-icon stat-icon--${tone}`}><Icon name={icon} size={19} /></span><p>{label}</p><strong>{plain ? value : money(value, locale)}</strong><small>{note}</small></article>;
}

function FeeStatus({ fee, locale }: { fee: FeeAssignment; locale: "es" | "ca" }) {
  return <span className={`status-pill status-pill--${fee.status}`}>{feeStatusLabel(fee.status, locale)}</span>;
}

function PaymentStatus({ payment, locale }: { payment: TreasuryPayment; locale: "es" | "ca" }) {
  const labels: Record<TreasuryPayment["status"], [string, string]> = { pending_confirmation: ["Pendiente de confirmar", "Pendent de confirmar"], confirmed: ["Confirmado", "Confirmat"], unallocated: ["Sin asignar", "Sense assignar"], reversed: ["Anulado", "Anul·lat"] };
  return <span className={`status-pill status-pill--${payment.status}`}>{labels[payment.status][locale === "ca" ? 1 : 0]}</span>;
}

function CloseButton({ onClose, label }: { onClose: () => void; label: string }) {
  return <button className="icon-button" type="button" onClick={onClose} aria-label={label}><Icon name="close" /></button>;
}

function EmptyState({ locale, title, description }: { locale: "es" | "ca"; title: string; description: string }) {
  return <div className="panel empty-search"><Icon name={locale === "ca" ? "search" : "search"} size={26} /><h2>{title}</h2><p>{description}</p></div>;
}

function formatDate(date: string, locale: "es" | "ca") {
  return new Intl.DateTimeFormat(locale === "ca" ? "ca-ES" : "es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

function methodLabel(method: TreasuryPayment["method"], locale: "es" | "ca") {
  const labels: Record<TreasuryPayment["method"], [string, string]> = { transfer: ["Transferencia", "Transferència"], cash: ["Efectivo", "Efectiu"], card: ["Tarjeta", "Targeta"], other: ["Otro", "Altre"] };
  return labels[method][locale === "ca" ? 1 : 0];
}

function accountingLabel(status: Expense["accountingStatus"], locale: "es" | "ca") {
  const labels: Record<Expense["accountingStatus"], [string, string]> = { not_posted: ["No contabilizado", "No comptabilitzat"], posted: ["Contabilizado", "Comptabilitzat"], reversed: ["Revertido", "Revertit"] };
  return labels[status][locale === "ca" ? 1 : 0];
}

function movementStatusLabel(status: EconomicMovement["status"], locale: "es" | "ca") {
  const labels: Record<EconomicMovement["status"], [string, string]> = { pending: ["Pendiente", "Pendent"], posted: ["Contabilizado", "Comptabilitzat"], reconciled: ["Conciliado", "Conciliat"] };
  return labels[status][locale === "ca" ? 1 : 0];
}

function sourceLabel(source: EconomicMovement["sourceType"], locale: "es" | "ca") {
  const labels: Record<EconomicMovement["sourceType"], [string, string]> = { payment: ["Pago", "Pagament"], expense: ["Gasto", "Despesa"], adjustment: ["Ajuste", "Ajust"] };
  return labels[source][locale === "ca" ? 1 : 0];
}

function demoText(value: string, locale: "es" | "ca") {
  if (locale === "es") return value;
  const translations: Record<string, string> = {
    "Cuota mensual": "Quota mensual",
    "Cuota mensual · Canalla": "Quota mensual · Canalla",
    "Cuenta corriente principal": "Compte corrent principal",
    "Caja": "Caixa",
    "Material": "Material",
    "Actuaciones": "Actuacions",
    "Instalaciones": "Instal·lacions",
    "Comunicación": "Comunicació",
    "Alquiler de autocar · Diada d’Hivern": "Lloguer d’autocar · Diada d’Hivern",
    "Alquiler del local": "Lloguer del local",
    "Cuota noviembre · Joan Martí": "Quota de novembre · Joan Martí",
    "Cuota noviembre · Aina Soler": "Quota de novembre · Aina Soler",
    "Revisión anual del material de ensayo": "Revisió anual del material d’assaig",
    "Alquiler de autocar para la Diada d’Hivern": "Lloguer d’autocar per a la Diada d’Hivern",
    "Servicios de imprenta para circular": "Serveis d’impremta per a la circular",
    "Cenas de equipo técnico": "Sopars de l’equip tècnic",
    "Inspección, limpieza y reposición de equipamiento utilizado en los ensayos.": "Inspecció, neteja i reposició de l’equipament utilitzat als assajos.",
    "Traslado colectivo de la colla para la actuación del 6 de diciembre.": "Trasllat col·lectiu de la colla per a l’actuació del 6 de desembre.",
    "Impresión de la circular mensual y cartelería informativa del local.": "Impressió de la circular mensual i cartelleria informativa del local.",
    "Cena de coordinación del equipo técnico tras la asamblea.": "Sopar de coordinació de l’equip tècnic després de l’assemblea.",
    "Cuota mensual de uso y mantenimiento del local social.": "Quota mensual d’ús i manteniment del local social.",
    "Diferencia no explicada en los datos de demo": "Diferència no explicada en les dades de demo",
    "Falta indicar las personas asistentes y dividir la parte personal.": "Falta indicar les persones assistents i dividir la part personal.",
    "Gasto de demostración": "Despesa de demostració",
    "30 nov · Joan creó el borrador": "30 nov · En Joan va crear l’esborrany",
    "30 nov · Laura envió a aprobación": "30 nov · La Laura va enviar a aprovació",
    "28 nov · Núria creó el gasto": "28 nov · La Núria va crear la despesa",
    "29 nov · Aprobado": "29 nov · Aprovat",
    "1 dic · Contabilizado por Laura": "1 des · Comptabilitzat per la Laura",
    "27 nov · Aina guardó borrador": "27 nov · L’Aina va desar l’esborrany",
    "25 nov · Marc envió a aprobación": "25 nov · En Marc va enviar a aprovació",
    "26 nov · La junta rechazó: documentación incompleta": "26 nov · La junta va rebutjar: documentació incompleta",
    "28 oct · Laura creó el gasto": "28 oct · La Laura va crear la despesa",
    "28 oct · Aprobado por la junta": "28 oct · Aprovat per la junta",
    "29 oct · Contabilizado por Núria": "29 oct · Comptabilitzat per la Núria",
    "Ahora · Borrador creado localmente": "Ara · Esborrany creat localment",
    "Ahora · Contabilizado en la demo": "Ara · Comptabilitzat a la demo",
    "Ahora · Cambios solicitados en demo": "Ara · Canvis demanats a la demo",
    "Ahora · Aprobado en demo": "Ara · Aprovat a la demo",
    "Ahora · Rechazado en demo": "Ara · Rebutjat a la demo",
  };
  return translations[value] ?? value;
}
