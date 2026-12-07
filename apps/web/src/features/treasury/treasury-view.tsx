"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import { useDialog } from "@/lib/use-dialog";
import type { Expense, ExpenseStatus, TreasuryData } from "@/types/domain";
import { useI18n } from "@/lib/i18n";

type TreasuryTab = "mine" | "overview" | "expenses" | "fees" | "reports";
type ExpenseFilter = "all" | ExpenseStatus;

function statusLabel(status: ExpenseStatus, locale: "es" | "ca") {
  const labels = {
    draft: locale === "ca" ? "Esborrany" : "Borrador",
    pending: locale === "ca" ? "Pendent" : "Pendiente",
    approved: locale === "ca" ? "Aprovat" : "Aprobado",
    rejected: locale === "ca" ? "Rebutjat" : "Rechazado",
  };
  return labels[status];
}

const eur = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
});

export function TreasuryView({
  data,
  initialSection,
}: {
  data: TreasuryData;
  initialSection?: string;
}) {
  const { locale, t } = useI18n();
  const [expenses, setExpenses] = useState(data.expenses);
  const [tab, setTab] = useState<TreasuryTab>(
    (["mine", "overview", "expenses", "fees", "reports"] as string[]).includes(initialSection ?? "")
      ? (initialSection as TreasuryTab)
      : "mine",
  );
  const [filter, setFilter] = useState<ExpenseFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [showNewExpense, setShowNewExpense] = useState(false);
  const [decisionNotice, setDecisionNotice] = useState("");

  const pendingApproval = useMemo(
    () => expenses.filter((expense) => expense.status === "pending").reduce((total, expense) => total + expense.amount, 0),
    [expenses],
  );
  const filteredExpenses = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return expenses.filter((expense) => {
      const matchesStatus = filter === "all" || expense.status === filter;
      const matchesQuery =
        !normalized ||
        `${expense.concept} ${expense.provider} ${expense.owner} ${expense.category} ${expense.reference}`
          .toLocaleLowerCase()
          .includes(normalized);
      return matchesStatus && matchesQuery;
    });
  }, [expenses, filter, query]);

  function updateExpenseDecision(expense: Expense, nextStatus: "approved" | "rejected", reason?: string) {
    const updated: Expense = {
      ...expense,
      status: nextStatus,
      rejectionReason: reason,
      history: [
        ...expense.history,
        nextStatus === "approved"
          ? "Ahora · Laura aprobó el gasto de demostración"
          : `Ahora · Laura rechazó el gasto${reason ? `: ${reason}` : ""}`,
      ],
    };
    setExpenses((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    setSelectedExpense(updated);
    setDecisionNotice(
      `Decisión local de demostración aplicada: gasto ${nextStatus === "approved" ? "aprobado" : "rechazado"}. No se ha contabilizado ni enviado nada.`,
    );
  }

  return (
    <div className="page-content treasury-page">
      <PageHeading
        eyebrow="Gestión económica"
        title={t("treasuryTitle")}
        description={locale === "ca" ? "Control clar, traçable i sense confondre obligacions amb moviments comptabilitzats." : "Control claro, trazable y sin confundir obligaciones con movimientos contabilizados."}
        action={
          <div className="heading-actions">
            <DemoBadge />
            <button className="button button--primary" type="button" onClick={() => setShowNewExpense(true)}>
              <Icon name="plus" size={18} />
              {t("newExpense")}
            </button>
          </div>
        }
      />
      <p className="sr-only" role="status" aria-live="polite">{decisionNotice}</p>

      {tab !== "mine" ? (
        <div className="treasury-alert">
          <span className="treasury-alert-icon"><Icon name="shield" size={18} /></span>
          <div>
            <strong>{locale === "ca" ? "Vista econòmica de demostració · accés no autoritzat" : "Vista económica de demostración · acceso no autorizado"}</strong>
            <p>{locale === "ca" ? `Els ${eur.format(pendingApproval)} pendents d’aprovació no constitueixen un moviment comptabilitzat.` : `Los ${eur.format(pendingApproval)} pendientes de aprobación no constituyen un movimiento contabilizado.`}</p>
          </div>
          <Link href="/informes" className="text-link">{locale === "ca" ? "Veure explicació" : "Ver explicación"} <Icon name="chevron-right" size={15} /></Link>
        </div>
      ) : (
        <p className="demo-scope-note"><Icon name="lock" size={16} /> {t("personalTreasuryDemo")} {locale === "ca" ? "Els saldos globals no es mostren fins a triar explícitament una altra secció demo." : "Los saldos globales no se muestran hasta elegir explícitamente otra sección demo."}</p>
      )}

      <div className="segmented-tabs" role="group" aria-label={locale === "ca" ? "Seccions de tresoreria" : "Secciones de tesorería"}>
        {([
          ["mine", t("mySituation")],
          ["overview", t("summary")],
          ["expenses", t("expenses")],
          ["fees", t("fees")],
          ["reports", t("reports")],
        ] as const).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={tab === value}
            className={tab === value ? "is-active" : ""}
            onClick={() => setTab(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "mine" && (
        <div className="treasury-personal-layout">
          <section className="panel treasury-personal-status">
            <div className="panel-heading">
              <div><p className="panel-eyebrow">{locale === "ca" ? "El teu compte · Laura Soler" : "Tu cuenta · Laura Soler"}</p><h2>{locale === "ca" ? "Quota de novembre" : "Cuota de noviembre"}</h2></div>
              <span className="status-pill status-pill--pending">{t("pending")}</span>
            </div>
            <div className="treasury-personal-amount">
              <span>{locale === "ca" ? "Import pendent" : "Importe pendiente"}</span><strong>{eur.format(24)}</strong>
              <small>{locale === "ca" ? "Obligació de demostració · No és un ingrés comptabilitzat" : "Obligación de demostración · No es un ingreso contabilizado"}</small>
            </div>
            <div className="personal-payment-steps">
              <div><Icon name="file" size={18} /><span><strong>{locale === "ca" ? "Quota esperada" : "Cuota esperada"}</strong><small>{locale === "ca" ? "Període novembre 2026" : "Periodo noviembre 2026"}</small></span></div>
              <div><Icon name="clock" size={18} /><span><strong>{locale === "ca" ? "Sense pagament vinculat a la demo" : "Sin pago vinculado en la demo"}</strong><small>{locale === "ca" ? "El cobrament i la seva assignació segueixen pendents d’implementació" : "El cobro y su asignación siguen pendientes de implementar"}</small></span></div>
            </div>
            <p className="settings-local-note">{locale === "ca" ? "Aquesta vista personal no permet pagar ni modificar la quota." : "Esta vista personal no permite pagar ni modificar la cuota."}</p>
          </section>
          <aside className="treasury-quick-actions">
            <button className="treasury-quick-action is-primary" type="button" onClick={() => setShowNewExpense(true)}>
              <span className="module-icon"><Icon name="plus" size={20} /></span>
              <span><strong>{locale === "ca" ? "Registrar una despesa demo" : "Registrar un gasto demo"}</strong><small>{locale === "ca" ? "Concepte, import, justificant i revisió." : "Concepto, importe, justificante y revisión."}</small></span>
              <Icon name="chevron-right" size={17} />
            </button>
            <button className="treasury-quick-action" type="button" onClick={() => setTab("fees")}>
              <span className="module-icon"><Icon name="wallet" size={20} /></span>
              <span><strong>Consultar cuotas</strong><small>Obligaciones e importes esperados.</small></span>
              <Icon name="chevron-right" size={17} />
            </button>
            <button className="treasury-quick-action" type="button" onClick={() => setTab("expenses")}>
              <span className="module-icon"><Icon name="file" size={20} /></span>
              <span><strong>Seguir gastos</strong><small>Estados de borrador, revisión y decisión.</small></span>
              <Icon name="chevron-right" size={17} />
            </button>
          </aside>
        </div>
      )}

      {tab === "overview" && (
        <div className="treasury-overview">
          <section className="finance-kpis" aria-label={locale === "ca" ? "Resum financer" : "Resumen financiero"}>
            <FinanceCard label={locale === "ca" ? "Saldo comptabilitzat" : "Saldo contabilizado"} value={data.accountedBalance} note={locale === "ca" ? "Només moviments comptabilitzats" : "Solo movimientos contabilizados"} icon="wallet" tone="blue" />
            <FinanceCard label={locale === "ca" ? "Ingressos del mes" : "Ingresos del mes"} value={data.monthlyIncome} note={locale === "ca" ? "Import il·lustratiu del període demo" : "Importe ilustrativo del periodo demo"} icon="arrow-down-right" tone="green" />
            <FinanceCard label={locale === "ca" ? "Despeses del mes" : "Gastos del mes"} value={data.monthlyExpenses} note={locale === "ca" ? "Import il·lustratiu del període demo" : "Importe ilustrativo del periodo demo"} icon="arrow-up-right" tone="coral" />
            <FinanceCard label={locale === "ca" ? "Pendent d’aprovar" : "Pendiente de aprobar"} value={pendingApproval} note={`${expenses.filter((item) => item.status === "pending").length} ${locale === "ca" ? "despeses en revisió" : "gastos en revisión"}`} icon="clock" tone="amber" />
          </section>

          <div className="finance-grid">
            <section className="panel balance-panel">
              <div className="panel-heading">
                <div><p className="panel-eyebrow">Situación</p><h2>Balance del año</h2></div>
                <span className="period-chip">2026</span>
              </div>
              <div className="balance-chart" aria-label={locale === "ca" ? "Evolució acumulada del balanç" : "Evolución acumulada del balance"}>
                {[38, 46, 43, 58, 52, 68, 65, 77, 72, 84, 92, 88].map((height, index) => (
                  <div className="balance-bar" key={index}>
                    <span style={{ height: `${height}%` }} />
                    <small>{["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][index]}</small>
                  </div>
                ))}
              </div>
              <div className="balance-legend">
                <span><i className="legend-dot legend-dot--blue" />Saldo contable</span>
                <strong>{eur.format(data.accountedBalance)}</strong>
              </div>
            </section>

            <section className="panel financial-health">
              <div className="panel-heading">
                <div><p className="panel-eyebrow">Control</p><h2>Estado financiero</h2></div>
                <span className="health-score">Resumen demo</span>
              </div>
              <div className="account-row">
                <span><Icon name="wallet" size={18} />Saldo contabilizado</span>
                <strong>{eur.format(data.accountedBalance)}</strong>
              </div>
              <div className="account-row">
                <span><Icon name="shield" size={18} />Referencia bancaria</span>
                <strong>{eur.format(data.bankBalance)}</strong>
              </div>
              <div className="account-row">
                <span><Icon name="clock" size={18} />Cuotas pendientes</span>
                <strong>{eur.format(data.pendingFees)}</strong>
              </div>
              <button className="inline-note" type="button" onClick={() => setTab("fees")}>
                Las cuotas pendientes son obligaciones; no se incluyen en el balance hasta cobrarse.
                <Icon name="chevron-right" size={16} />
              </button>
            </section>
          </div>

          <section className="panel">
            <div className="panel-heading">
              <div><p className="panel-eyebrow">Última actividad</p><h2>Gastos que necesitan seguimiento</h2></div>
              <button className="text-link" type="button" onClick={() => setTab("expenses")}>Ver todos <Icon name="chevron-right" size={15} /></button>
            </div>
            <ExpenseTable expenses={expenses.slice(0, 3)} onSelect={setSelectedExpense} />
          </section>
        </div>
      )}

      {tab === "expenses" && (
        <section className="panel expenses-panel">
          <details className="treasury-state-guide">
            <summary>¿Qué significa cada estado?</summary>
            <dl>
              <div><dt>Borrador</dt><dd>Captura no enviada; en esta demo no se conserva al cerrar.</dd></div>
              <div><dt>Guardado</dt><dd>Persistencia local o del servidor confirmada; no disponible en esta demo.</dd></div>
              <div><dt>Enviado</dt><dd>Gasto remitido al flujo de revisión; no disponible en esta demo.</dd></div>
              <div><dt>Pendiente de revisión</dt><dd>Decisión de revisión simulada.</dd></div>
              <div><dt>Aprobado</dt><dd>Decisión local; no implica contabilización.</dd></div>
              <div><dt>Contabilizado</dt><dd>Estado futuro no disponible en la demo.</dd></div>
            </dl>
          </details>
          <div className="filter-toolbar">
            <label className="search-control">
              <Icon name="search" size={18} />
              <span className="sr-only">{locale === "ca" ? "Cercar despeses" : "Buscar gastos"}</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={locale === "ca" ? "Cercar concepte, proveïdor o categoria" : "Buscar concepto, proveedor o categoría"} />
            </label>
            <label className="filter-control">
              <Icon name="filter" size={17} />
              <span className="sr-only">Estado del gasto</span>
              <select value={filter} onChange={(event) => setFilter(event.target.value as ExpenseFilter)}>
                <option value="all">Todos los estados</option>
                <option value="draft">Borradores</option>
                <option value="pending">Pendientes</option>
                <option value="approved">Aprobados</option>
                <option value="rejected">Rechazados</option>
              </select>
            </label>
          </div>
          <div className="expense-status-summary">
            {(["pending", "approved", "rejected", "draft"] as ExpenseStatus[]).map((status) => (
              <button
                type="button"
                className={filter === status ? "is-active" : ""}
                aria-pressed={filter === status}
                key={status}
                onClick={() => setFilter(filter === status ? "all" : status)}
              >
                <span>{statusLabel(status, locale)}</span>
                <strong>{expenses.filter((item) => item.status === status).length}</strong>
              </button>
            ))}
          </div>
          {filteredExpenses.length ? (
            <ExpenseTable expenses={filteredExpenses} onSelect={setSelectedExpense} />
          ) : (
            <div className="empty-search">
              <Icon name="search" size={26} />
              <h2>No hay resultados</h2>
              <p>Prueba otra búsqueda o elimina el filtro seleccionado.</p>
            </div>
          )}
        </section>
      )}

      {tab === "fees" && (
        <section className="panel">
          <div className="panel-heading">
            <div><p className="panel-eyebrow">Obligaciones</p><h2>Cuotas de noviembre</h2></div>
            <span className="demo-only-label">No contabilizan hasta cobrarse</span>
          </div>
          <div className="responsive-table">
            <table>
              <caption className="sr-only">Cuotas de noviembre, importes esperados y cobrados</caption>
              <thead><tr><th>Persona</th><th>Periodo</th><th>Esperado</th><th>Cobrado</th><th>Estado</th></tr></thead>
              <tbody>
                {data.fees.map((fee) => (
                  <tr key={fee.id}>
                    <th scope="row">{fee.member}</th>
                    <td data-label="Periodo">{fee.period}</td>
                    <td data-label="Esperado">{eur.format(fee.expected)}</td>
                    <td data-label="Cobrado">{eur.format(fee.paid)}</td>
                    <td data-label={locale === "ca" ? "Estat" : "Estado"}><span className={`status-pill status-pill--${fee.status}`}>{fee.status === "paid" ? (locale === "ca" ? "Pagada" : "Pagada") : fee.status === "partial" ? "Parcial" : fee.status === "exempt" ? (locale === "ca" ? "Exempta" : "Exenta") : t("pending")}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "reports" && (
        <section className="report-menu-grid">
          {[
            ["Resumen mensual", "Ingresos, gastos y saldos contabilizados", "file"],
            ["Presupuesto frente a real", "Desviaciones por actividad y categoría", "report"],
            ["Cuotas pendientes", "Detalle individual con acceso restringido", "people"],
            ["Libro de movimientos", "Historial cronológico auditable", "shield"],
          ].map(([title, description, icon]) => (
            <article className="report-option" key={title}>
              <span className="module-icon"><Icon name={icon as "file" | "report" | "people" | "shield"} size={21} /></span>
              <h2>{title}</h2>
              <p>{description}</p>
              <span className="demo-only-label">Exportación no disponible en esta demo local</span>
            </article>
          ))}
        </section>
      )}

      {selectedExpense && (
        <ExpenseDetail
          expense={selectedExpense}
          onClose={() => setSelectedExpense(null)}
          onApprove={(expense) => updateExpenseDecision(expense, "approved")}
          onReject={(expense, reason) => updateExpenseDecision(expense, "rejected", reason)}
        />
      )}
      {showNewExpense && <NewExpenseDialog onClose={() => setShowNewExpense(false)} />}
    </div>
  );
}

function FinanceCard({ label, value, note, icon, tone }: { label: string; value: number; note: string; icon: "wallet" | "arrow-down-right" | "arrow-up-right" | "clock"; tone: string }) {
  return (
    <article className="finance-card">
      <span className={`stat-icon stat-icon--${tone}`}><Icon name={icon} size={19} /></span>
      <p>{label}</p>
      <strong>{eur.format(value)}</strong>
      <small>{note}</small>
    </article>
  );
}

function ExpenseTable({ expenses, onSelect }: { expenses: Expense[]; onSelect: (expense: Expense) => void }) {
  const { locale, content } = useI18n();
  return (
    <div className="expense-table responsive-table">
      <table>
        <caption className="sr-only">Registros de gastos de la demostración</caption>
        <thead>
          <tr><th scope="col">Concepto</th><th scope="col">Fecha</th><th scope="col">Estado</th><th scope="col">Importe</th><th scope="col">Justificante</th><th><span className="sr-only">Acción</span></th></tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <th scope="row">
                <span className="expense-concept">
                  <span className="expense-file"><Icon name={expense.hasReceipt ? "paperclip" : "file"} size={17} /></span>
                  <span><strong>{content(expense.concept)}</strong><small>{expense.provider} · {content(expense.category)} · {expense.owner}</small></span>
                </span>
              </th>
              <td className="expense-date" data-label="Fecha">{expense.date}</td>
              <td data-label={locale === "ca" ? "Estat" : "Estado"}><span className={`status-pill status-pill--${expense.status}`}>{statusLabel(expense.status, locale)}</span></td>
              <td data-label="Importe"><strong className="expense-amount">{eur.format(expense.amount)}</strong></td>
              <td data-label="Justificante">
                <span className={`receipt-state${expense.hasReceipt ? " has-receipt" : ""}`} aria-label={expense.hasReceipt ? "Justificante adjunto" : "Sin justificante"} title={expense.hasReceipt ? "Justificante adjunto" : "Sin justificante"}>
                  <Icon name={expense.hasReceipt ? "paperclip" : "file"} size={14} />
                </span>
              </td>
              <td>
                <button className="icon-button" type="button" aria-label={`Revisar ${expense.concept}`} onClick={() => onSelect(expense)}>
                  <Icon name="chevron-right" size={17} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ExpenseDetail({
  expense,
  onClose,
  onApprove,
  onReject,
}: {
  expense: Expense;
  onClose: () => void;
  onApprove: (expense: Expense) => void;
  onReject: (expense: Expense, reason: string) => void;
}) {
  const { locale, t, content } = useI18n();
  const dialogRef = useDialog<HTMLElement>(onClose);
  const [rejecting, setRejecting] = useState(false);
  const [approving, setApproving] = useState(false);
  const [reason, setReason] = useState("");
  const [rejectionError, setRejectionError] = useState("");

  function rejectExpense(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedReason = reason.trim();
    if (trimmedReason.length < 5) {
      setRejectionError("Escribe un motivo de al menos 5 caracteres.");
      document.getElementById("expense-rejection")?.focus();
      return;
    }
    setRejectionError("");
    onReject(expense, trimmedReason);
  }

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section ref={dialogRef} className="drawer" role="dialog" aria-modal="true" aria-labelledby="expense-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <div><span className="eyebrow">{expense.reference}</span><h2 id="expense-title">{content(expense.concept)}</h2></div>
          <button className="icon-button" type="button" aria-label={locale === "ca" ? "Tancar detall" : "Cerrar detalle"} onClick={onClose}><Icon name="close" /></button>
        </div>
        <div className="drawer-amount"><strong>{eur.format(expense.amount)}</strong><span className={`status-pill status-pill--${expense.status}`}>{statusLabel(expense.status, locale)}</span></div>
        {expense.status === "rejected" && <div className="rejection-box"><strong>Motivo del rechazo</strong><p>{expense.rejectionReason}</p></div>}
        {expense.status === "pending" && <div className="pending-box"><Icon name="clock" size={19} /><p>Este gasto está pendiente de decisión. La aprobación y la contabilización son pasos distintos.</p></div>}
        <dl className="detail-list">
          <div><dt>Fecha</dt><dd>{expense.date}</dd></div>
          <div><dt>Categoría</dt><dd>{expense.category}</dd></div>
          <div><dt>Proveedor</dt><dd>{expense.provider}</dd></div>
          <div><dt>Responsable</dt><dd>{expense.owner}</dd></div>
          <div><dt>Cuenta</dt><dd>{expense.account}</dd></div>
          <div><dt>Actividad</dt><dd>{expense.activity}</dd></div>
          <div><dt>Justificante</dt><dd>{expense.hasReceipt ? <span className="document-link"><Icon name="paperclip" size={15} />{expense.receiptName ?? "Documento privado"}</span> : "Pendiente de adjuntar"}</dd></div>
        </dl>
        <div className="expense-description">
          <h3>Descripción</h3>
          <p>{content(expense.description)}</p>
          {expense.observations && <><h3>Observaciones</h3><p>{expense.observations}</p></>}
        </div>
        {expense.status === "pending" && (
          <div className="approval-actions">
            <div>
              <p className="eyebrow">{locale === "ca" ? "Decisió local de demostració" : "Decisión local de demostración"}</p>
              <h3>{locale === "ca" ? "Revisar despesa pendent" : "Revisar gasto pendiente"}</h3>
              <p>{locale === "ca" ? "La decisió només canvia aquest estat al navegador: no comptabilitza, notifica ni envia dades." : "La decisión solo cambia este estado en tu navegador: no contabiliza, notifica ni envía datos."}</p>
            </div>
            {rejecting ? (
              <form className="reject-form" onSubmit={rejectExpense} noValidate>
                <label htmlFor="expense-rejection">Motivo del rechazo <span aria-hidden="true">*</span></label>
                <textarea
                  id="expense-rejection"
                  value={reason}
                  onChange={(event) => {
                    setReason(event.target.value);
                    if (rejectionError) setRejectionError("");
                  }}
                  placeholder={locale === "ca" ? "Indica què s’ha de corregir" : "Indica qué debe corregirse"}
                  minLength={5}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(rejectionError)}
                  aria-describedby={rejectionError ? "expense-rejection-error expense-rejection-help" : "expense-rejection-help"}
                />
                <small id="expense-rejection-help">Mínimo 5 caracteres. Solo se conservará en esta demo local.</small>
                {rejectionError && <small className="field-error" id="expense-rejection-error" role="alert">{rejectionError}</small>}
                <div>
                  <button className="button button--secondary" type="button" onClick={() => { setRejecting(false); setRejectionError(""); }}>{t("cancel")}</button>
                  <button className="button button--danger" type="submit">{locale === "ca" ? "Confirmar rebuig local" : "Confirmar rechazo local"}</button>
                </div>
              </form>
            ) : approving ? (
              <div className="approval-confirmation">
                <p><strong>{locale === "ca" ? "Aprovaràs només aquesta demo." : "Vas a aprobar solo esta demo."}</strong> {locale === "ca" ? "La decisió canviarà l’estat local, però no comptabilitzarà ni enviarà cap despesa." : "La decisión cambiará el estado local, pero no contabilizará ni enviará ningún gasto."}</p>
                <div className="approval-buttons">
                  <button className="button button--secondary" type="button" onClick={() => setApproving(false)}>{t("cancel")}</button>
                  <button className="button button--primary" type="button" onClick={() => onApprove(expense)}>{locale === "ca" ? "Confirmar aprovació demo" : "Confirmar aprobación demo"}</button>
                </div>
              </div>
            ) : (
              <div className="approval-buttons">
                <button className="button button--secondary button--reject" type="button" onClick={() => setRejecting(true)}><Icon name="close" size={17} />{locale === "ca" ? "Rebutjar localment" : "Rechazar localmente"}</button>
                <button className="button button--primary" type="button" onClick={() => setApproving(true)}><Icon name="check" size={17} />{locale === "ca" ? "Aprovar localment" : "Aprobar localmente"}</button>
              </div>
            )}
          </div>
        )}
        <div className="history-block">
          <h3>Historial de aprobación</h3>
          <ol>{expense.history.map((item, index) => <li key={item}><span>{index + 1}</span>{item}</li>)}</ol>
        </div>
        <div className="drawer-footer"><button className="button button--secondary" type="button" onClick={onClose}>Cerrar</button></div>
      </section>
    </div>
  );
}

type ExpenseFormValues = {
  concept: string;
  amount: string;
  description: string;
  date: string;
  category: string;
  provider: string;
  owner: string;
  account: string;
  activity: string;
  observations: string;
};

const initialExpenseForm: ExpenseFormValues = {
  concept: "",
  amount: "",
  description: "",
  date: "",
  category: "",
  provider: "",
  owner: "",
  account: "",
  activity: "",
  observations: "",
};

function NewExpenseDialog({ onClose }: { onClose: () => void }) {
  const { locale, t } = useI18n();
  const [closeWarning, setCloseWarning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef("");
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const completeHeadingRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [completed, setCompleted] = useState<"validated" | null>(null);
  const [values, setValues] = useState(initialExpenseForm);
  const [receipt, setReceipt] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function requestClose() {
    const hasDraft = Boolean(receipt) || Object.values(values).some((value) => value.trim());
    if (!completed && hasDraft) {
      setCloseWarning(true);
      return;
    }
    onClose();
  }

  const dialogRef = useDialog<HTMLElement>(requestClose);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  useEffect(() => {
    if (!completed) return;
    completeHeadingRef.current?.focus();
  }, [completed]);

  function updateValue<K extends keyof ExpenseFormValues>(name: K, value: ExpenseFormValues[K]) {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
  }

  function focusFirstError(nextErrors: Record<string, string>) {
    const firstField = Object.keys(nextErrors).find((key) => nextErrors[key]);
    if (firstField) requestAnimationFrame(() => document.getElementById(`expense-${firstField}`)?.focus());
  }

  function validateStepOne() {
    const nextErrors: Record<string, string> = {};
    if (values.concept.trim().length < 3) nextErrors.concept = locale === "ca" ? "Escriu un concepte d’almenys 3 caràcters." : "Escribe un concepto de al menos 3 caracteres.";
    if (!values.amount || Number(values.amount) <= 0) nextErrors.amount = locale === "ca" ? "L’import ha de ser superior a zero." : "El importe debe ser mayor que cero.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) focusFirstError(nextErrors);
    return !Object.keys(nextErrors).length;
  }

  function validateStepTwo() {
    const nextErrors: Record<string, string> = {};
    if (!values.date) nextErrors.date = locale === "ca" ? "Selecciona una data." : "Selecciona una fecha.";
    if (!values.category) nextErrors.category = locale === "ca" ? "Selecciona una categoria." : "Selecciona una categoría.";
    if (!values.provider.trim()) nextErrors.provider = locale === "ca" ? "Indica el proveïdor." : "Indica el proveedor.";
    if (!values.owner) nextErrors.owner = locale === "ca" ? "Indica la persona responsable." : "Indica la persona responsable.";
    if (!values.account) nextErrors.account = locale === "ca" ? "Selecciona un compte." : "Selecciona una cuenta.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) focusFirstError(nextErrors);
    return !Object.keys(nextErrors).length;
  }

  function continueFlow(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateStepOne()) return;
    setStep(2);
    setErrors({});
    requestAnimationFrame(() => stepHeadingRef.current?.focus());
  }

  function continueReceipt(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep(3);
    setErrors({});
    requestAnimationFrame(() => stepHeadingRef.current?.focus());
  }

  function validateFullDraft(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (validateStepTwo()) setCompleted("validated");
  }

  function removeReceipt() {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = "";
    setPreviewUrl("");
    setReceipt(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function selectReceipt(selectedFile: File | null) {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    const canPreview = selectedFile && (selectedFile.type.startsWith("image/") || selectedFile.type === "application/pdf");
    const nextUrl = canPreview ? URL.createObjectURL(selectedFile) : "";
    previewUrlRef.current = nextUrl;
    setPreviewUrl(nextUrl);
    setReceipt(selectedFile);
  }

  function fieldDescription(name: keyof ExpenseFormValues) {
    return errors[name] ? `expense-${name}-error` : undefined;
  }

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={requestClose}>
      <section ref={dialogRef} className="expense-modal" role="dialog" aria-modal="true" aria-labelledby="new-expense-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <div><span className="eyebrow">{t("treasuryTitle")} · {locale === "ca" ? "Captura local" : "Captura local"}</span><h2 id="new-expense-title">{t("newExpense")}</h2></div>
          <button className="icon-button" type="button" aria-label={locale === "ca" ? "Tancar formulari" : "Cerrar formulario"} onClick={requestClose}><Icon name="close" /></button>
        </div>
        {closeWarning && (
          <div className="unsaved-warning" role="alert">
            <div><strong>{locale === "ca" ? "Hi ha una captura sense desar." : "Hay una captura sin guardar."}</strong><p>{locale === "ca" ? "Si tanques ara, es perdran aquestes dades locals." : "Si cierras ahora, se perderán estos datos locales."}</p></div>
            <div><button className="button button--secondary" type="button" onClick={() => setCloseWarning(false)}>{locale === "ca" ? "Continuar editant" : "Seguir editando"}</button><button className="button button--danger" type="button" onClick={onClose}>{locale === "ca" ? "Descartar demo" : "Descartar demo"}</button></div>
          </div>
        )}
        {completed ? (
          <div className="form-complete" role="status" aria-live="polite">
            <span className="empty-state-icon"><Icon name="check" size={26} /></span>
            <h3 ref={completeHeadingRef} tabIndex={-1}>{t("preparedReview")}</h3>
            <p>{locale === "ca" ? "Només demostració. No s’ha pujat el fitxer, enviat la despesa, creat cap registre ni comptabilitzat cap import." : "Demostración solamente. No se ha subido el archivo, enviado el gasto, creado un registro ni contabilizado ningún importe."}</p>
            <button className="button button--primary" type="button" onClick={onClose}>{locale === "ca" ? "Entès" : "Entendido"}</button>
          </div>
        ) : (
          <>
            <div className="panel-heading">
              <div><p className="panel-eyebrow">{locale === "ca" ? "Pas" : "Paso"} {step} {locale === "ca" ? "de" : "de"} 3</p><h3 ref={stepHeadingRef} tabIndex={-1}>{step === 1 ? (locale === "ca" ? "Concepte i import" : "Concepto e importe") : step === 2 ? (locale === "ca" ? "Justificant" : "Justificante") : (locale === "ca" ? "Revisar la informació" : "Revisar la información")}</h3></div>
              <span className="demo-only-label">{locale === "ca" ? "Només local" : "Solo local"}</span>
            </div>
            <p>{locale === "ca" ? "Les dades i el justificant romanen únicament en aquest formulari de demostració." : "Los datos y el justificante permanecen únicamente en este formulario de demostración."}</p>
            {step === 1 ? (
              <form className="expense-form" onSubmit={continueFlow} noValidate>
                {Object.values(errors).some(Boolean) && <p className="form-error-summary" role="alert">{locale === "ca" ? "Revisa els camps marcats abans de continuar." : "Revisa los campos marcados antes de continuar."}</p>}
                <label htmlFor="expense-concept">
                  <span>{locale === "ca" ? "Concepte" : "Concepto"} <span aria-hidden="true">*</span></span>
                  <input id="expense-concept" name="concept" minLength={3} required aria-required="true" value={values.concept} onChange={(event) => updateValue("concept", event.target.value)} placeholder={locale === "ca" ? "P. ex. Material per a l’assaig" : "Ej. Material para el ensayo"} aria-invalid={Boolean(errors.concept)} aria-describedby={fieldDescription("concept")} />
                  <FieldError name="concept" message={errors.concept} />
                </label>
                <label htmlFor="expense-amount">
                  <span>{locale === "ca" ? "Import" : "Importe"} <span aria-hidden="true">*</span></span>
                  <input id="expense-amount" name="amount" type="number" inputMode="decimal" min="0.01" step="0.01" required aria-required="true" value={values.amount} onChange={(event) => updateValue("amount", event.target.value)} placeholder="0,00" aria-invalid={Boolean(errors.amount)} aria-describedby={fieldDescription("amount")} />
                  <FieldError name="amount" message={errors.amount} />
                </label>
                <div className="drawer-footer">
                  <button className="button button--secondary" type="button" onClick={requestClose}>{t("cancel")}</button>
                  <button className="button button--primary" type="submit">{t("continue")} <Icon name="chevron-right" size={16} /></button>
                </div>
              </form>
            ) : step === 2 ? (
              <form className="expense-form" onSubmit={continueReceipt} noValidate>
                <div>
                  <label className="upload-field" htmlFor="expense-receipt">
                    <Icon name="paperclip" size={20} />
                    <span><strong>{receipt ? (locale === "ca" ? "Canviar justificant" : "Cambiar justificante") : (locale === "ca" ? "Adjuntar justificant o factura" : "Adjuntar justificante o factura")}</strong><small>{locale === "ca" ? "PDF, JPG o PNG · Vista prèvia local · No es puja" : "PDF, JPG o PNG · Vista previa local · No se sube"}</small></span>
                    <input ref={fileInputRef} className="file-input" id="expense-receipt" name="receipt" type="file" accept=".pdf,image/jpeg,image/png" aria-describedby="expense-receipt-help" onChange={(event) => selectReceipt(event.target.files?.[0] ?? null)} />
                  </label>
                  <small id="expense-receipt-help">{locale === "ca" ? "Opcional en aquesta demo. El fitxer només es mostra al navegador." : "Opcional en esta demo. El archivo solo se muestra en el navegador."}</small>
                </div>
                {receipt && (
                  <div className="attachment-preview">
                    {previewUrl && receipt.type.startsWith("image/") && <Image src={previewUrl} width={320} height={220} unoptimized alt={`Vista previa de ${receipt.name}`} />}
                    {previewUrl && receipt.type === "application/pdf" && <iframe src={previewUrl} title={`Vista previa de ${receipt.name}`} />}
                    <div><strong>{receipt.name}</strong><small>{receipt.type || "Archivo"} · {Math.max(1, Math.round(receipt.size / 1024))} KB · Local</small></div>
                    <button className="button button--secondary" type="button" onClick={removeReceipt}><Icon name="close" size={15} />{locale === "ca" ? "Eliminar" : "Eliminar"}</button>
                  </div>
                )}
                <div className="drawer-footer">
                  <button className="button button--secondary" type="button" onClick={() => { setStep(1); requestAnimationFrame(() => stepHeadingRef.current?.focus()); }}>{t("back")}</button>
                  <button className="button button--primary" type="submit">{locale === "ca" ? "Revisar dades" : "Revisar datos"} <Icon name="chevron-right" size={16} /></button>
                </div>
              </form>
            ) : (
              <form className="expense-form" onSubmit={validateFullDraft} noValidate>
                {Object.values(errors).some(Boolean) && <p className="form-error-summary" role="alert">{locale === "ca" ? "Completa els camps obligatoris d’aquest pas." : "Completa los campos obligatorios de este paso."}</p>}
                <div className="expense-review-summary">
                  <span><small>{locale === "ca" ? "Concepte" : "Concepto"}</small><strong>{values.concept}</strong></span>
                  <span><small>{locale === "ca" ? "Import" : "Importe"}</small><strong>{eur.format(Number(values.amount) || 0)}</strong></span>
                  <span><small>{locale === "ca" ? "Justificant" : "Justificante"}</small><strong>{receipt?.name ?? (locale === "ca" ? "Sense fitxer · opcional a la demo" : "Sin archivo · opcional en demo")}</strong></span>
                </div>
                <div className="form-row">
                  <label htmlFor="expense-date"><span>{locale === "ca" ? "Data" : "Fecha"} <span aria-hidden="true">*</span></span><input id="expense-date" name="date" type="date" required aria-required="true" value={values.date} onChange={(event) => updateValue("date", event.target.value)} aria-invalid={Boolean(errors.date)} aria-describedby={fieldDescription("date")} /><FieldError name="date" message={errors.date} /></label>
                  <label htmlFor="expense-category"><span>{locale === "ca" ? "Categoria" : "Categoría"} <span aria-hidden="true">*</span></span><select id="expense-category" name="category" required aria-required="true" value={values.category} onChange={(event) => updateValue("category", event.target.value)} aria-invalid={Boolean(errors.category)} aria-describedby={fieldDescription("category")}><option value="" disabled>{locale === "ca" ? "Selecciona categoria" : "Selecciona categoría"}</option><option>Material</option><option>{locale === "ca" ? "Actuacions" : "Actuaciones"}</option><option>{locale === "ca" ? "Instal·lacions" : "Instalaciones"}</option><option>{locale === "ca" ? "Comunicació" : "Comunicación"}</option></select><FieldError name="category" message={errors.category} /></label>
                </div>
                <div className="form-row">
                  <label htmlFor="expense-provider"><span>{locale === "ca" ? "Proveïdor" : "Proveedor"} <span aria-hidden="true">*</span></span><input id="expense-provider" name="provider" required aria-required="true" value={values.provider} onChange={(event) => updateValue("provider", event.target.value)} placeholder={locale === "ca" ? "Nom del proveïdor" : "Nombre del proveedor"} aria-invalid={Boolean(errors.provider)} aria-describedby={fieldDescription("provider")} /><FieldError name="provider" message={errors.provider} /></label>
                  <label htmlFor="expense-owner"><span>{locale === "ca" ? "Responsable" : "Responsable"} <span aria-hidden="true">*</span></span><select id="expense-owner" name="owner" required aria-required="true" value={values.owner} onChange={(event) => updateValue("owner", event.target.value)} aria-invalid={Boolean(errors.owner)} aria-describedby={fieldDescription("owner")}><option value="" disabled>{locale === "ca" ? "Selecciona persona" : "Selecciona persona"}</option><option>Laura Soler</option><option>Joan Martí</option><option>Núria Gil</option><option>Aina Soler</option></select><FieldError name="owner" message={errors.owner} /></label>
                </div>
                <div className="form-row">
                  <label htmlFor="expense-account"><span>{locale === "ca" ? "Compte econòmic" : "Cuenta económica"} <span aria-hidden="true">*</span></span><select id="expense-account" name="account" required aria-required="true" value={values.account} onChange={(event) => updateValue("account", event.target.value)} aria-invalid={Boolean(errors.account)} aria-describedby={fieldDescription("account")}><option value="" disabled>{locale === "ca" ? "Selecciona compte" : "Selecciona cuenta"}</option><option>{locale === "ca" ? "Compte corrent principal" : "Cuenta corriente principal"}</option><option>{locale === "ca" ? "Targeta de tresoreria" : "Tarjeta de tesorería"}</option><option>{locale === "ca" ? "Caixa d’efectiu" : "Caja de efectivo"}</option></select><FieldError name="account" message={errors.account} /></label>
                  <label htmlFor="expense-activity"><span>{locale === "ca" ? "Activitat relacionada" : "Actividad relacionada"}</span><input id="expense-activity" name="activity" value={values.activity} onChange={(event) => updateValue("activity", event.target.value)} placeholder={locale === "ca" ? "Opcional" : "Opcional"} /></label>
                </div>
                <label htmlFor="expense-description"><span>{locale === "ca" ? "Descripció" : "Descripción"}</span><textarea id="expense-description" name="description" rows={3} value={values.description} onChange={(event) => updateValue("description", event.target.value)} placeholder={locale === "ca" ? "Descriu el motiu i l’abast de la despesa" : "Describe el motivo y alcance del gasto"} /></label>
                <label htmlFor="expense-observations"><span>{locale === "ca" ? "Observacions" : "Observaciones"}</span><textarea id="expense-observations" name="observations" rows={2} value={values.observations} onChange={(event) => updateValue("observations", event.target.value)} placeholder={locale === "ca" ? "Informació addicional per a la persona que revisa" : "Información adicional para la persona que revisa"} /></label>
                <div className="drawer-footer">
                  <button className="button button--secondary" type="button" onClick={() => { setStep(2); setErrors({}); requestAnimationFrame(() => stepHeadingRef.current?.focus()); }}>{t("back")}</button>
                  <button className="button button--primary" type="submit">{locale === "ca" ? "Preparar per a revisió demo" : "Preparar para revisión demo"}</button>
                </div>
              </form>
            )}
          </>
        )}
      </section>
    </div>
  );
}

function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return <small className="field-error" id={`expense-${name}-error`} role="alert">{message}</small>;
}
