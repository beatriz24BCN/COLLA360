"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Icon } from "@/components/ui/icon";
import { PageHeading } from "@/components/ui/page-heading";
import { useDialog } from "@/lib/use-dialog";
import type { Expense, ExpenseStatus, TreasuryData } from "@/types/domain";

type TreasuryTab = "overview" | "expenses" | "fees" | "reports";
type ExpenseFilter = "all" | ExpenseStatus;

const statusLabels: Record<ExpenseStatus, string> = {
  draft: "Borrador",
  pending: "Pendiente",
  approved: "Aprobado",
  rejected: "Rechazado",
};

const eur = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
});

export function TreasuryView({ data }: { data: TreasuryData }) {
  const [expenses, setExpenses] = useState(data.expenses);
  const [tab, setTab] = useState<TreasuryTab>("overview");
  const [filter, setFilter] = useState<ExpenseFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [showNewExpense, setShowNewExpense] = useState(false);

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
  }

  return (
    <div className="page-content treasury-page">
      <PageHeading
        eyebrow="Gestión económica"
        title="Tesorería"
        description="Control claro, trazable y sin confundir obligaciones con movimientos contabilizados."
        action={
          <div className="heading-actions">
            <DemoBadge />
            <button className="button button--primary" type="button" onClick={() => setShowNewExpense(true)}>
              <Icon name="plus" size={18} />
              Nuevo gasto
            </button>
          </div>
        }
      />

      <div className="treasury-alert">
        <span className="treasury-alert-icon"><Icon name="shield" size={18} /></span>
        <div>
          <strong>Saldo contabilizado: {eur.format(data.accountedBalance)}</strong>
          <p>Los {eur.format(pendingApproval)} pendientes de aprobación no reducen este saldo.</p>
        </div>
        <Link href="/informes" className="text-link">Ver explicación <Icon name="chevron-right" size={15} /></Link>
      </div>

      <div className="segmented-tabs" role="tablist" aria-label="Secciones de tesorería">
        {([
          ["overview", "Resumen"],
          ["expenses", "Gastos"],
          ["fees", "Cuotas"],
          ["reports", "Informes"],
        ] as const).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            className={tab === value ? "is-active" : ""}
            onClick={() => setTab(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="treasury-overview">
          <section className="finance-kpis" aria-label="Resumen financiero">
            <FinanceCard label="Saldo contabilizado" value={data.accountedBalance} note="Solo movimientos contabilizados" icon="wallet" tone="blue" />
            <FinanceCard label="Ingresos del mes" value={data.monthlyIncome} note="+12,4 % frente al mes anterior" icon="arrow-down-right" tone="green" />
            <FinanceCard label="Gastos del mes" value={data.monthlyExpenses} note="72 % del presupuesto mensual" icon="arrow-up-right" tone="coral" />
            <FinanceCard label="Pendiente de aprobar" value={pendingApproval} note={`${expenses.filter((item) => item.status === "pending").length} gastos en revisión`} icon="clock" tone="amber" />
          </section>

          <div className="finance-grid">
            <section className="panel balance-panel">
              <div className="panel-heading">
                <div><p className="panel-eyebrow">Situación</p><h2>Balance del año</h2></div>
                <span className="period-chip">2026</span>
              </div>
              <div className="balance-chart" aria-label="Evolución acumulada del balance">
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
                <span className="health-score">Saludable</span>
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
          <div className="filter-toolbar">
            <label className="search-control">
              <Icon name="search" size={18} />
              <span className="sr-only">Buscar gastos</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar concepto, proveedor o categoría" />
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
                key={status}
                onClick={() => setFilter(filter === status ? "all" : status)}
              >
                <span>{statusLabels[status]}</span>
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
              <thead><tr><th>Persona</th><th>Periodo</th><th>Esperado</th><th>Cobrado</th><th>Estado</th></tr></thead>
              <tbody>
                {data.fees.map((fee) => (
                  <tr key={fee.id}>
                    <td><strong>{fee.member}</strong></td>
                    <td>{fee.period}</td>
                    <td>{eur.format(fee.expected)}</td>
                    <td>{eur.format(fee.paid)}</td>
                    <td><span className={`status-pill status-pill--${fee.status}`}>{fee.status === "paid" ? "Pagada" : fee.status === "partial" ? "Parcial" : fee.status === "exempt" ? "Exenta" : "Pendiente"}</span></td>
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
              <button className="button button--secondary" type="button"><Icon name="download" size={17} />Preparar exportación demo</button>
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
  return (
    <div className="expense-table">
      <div className="expense-table-head"><span>Concepto</span><span>Fecha</span><span>Estado</span><span>Importe</span><span className="sr-only">Justificante</span><span /></div>
      {expenses.map((expense) => (
        <button className="expense-row" type="button" key={expense.id} onClick={() => onSelect(expense)}>
          <span className="expense-concept">
            <span className="expense-file"><Icon name={expense.hasReceipt ? "paperclip" : "file"} size={17} /></span>
            <span><strong>{expense.concept}</strong><small>{expense.provider} · {expense.category} · {expense.owner}</small></span>
          </span>
          <span className="expense-date">{expense.date}</span>
          <span><span className={`status-pill status-pill--${expense.status}`}>{statusLabels[expense.status]}</span></span>
          <strong className="expense-amount">{eur.format(expense.amount)}</strong>
          <span className={`receipt-state${expense.hasReceipt ? " has-receipt" : ""}`} aria-label={expense.hasReceipt ? "Justificante adjunto" : "Sin justificante"} title={expense.hasReceipt ? "Justificante adjunto" : "Sin justificante"}>
            <Icon name={expense.hasReceipt ? "paperclip" : "file"} size={14} />
          </span>
          <Icon name="chevron-right" size={17} />
        </button>
      ))}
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
  const dialogRef = useDialog<HTMLElement>(onClose);
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section ref={dialogRef} className="drawer" role="dialog" aria-modal="true" aria-labelledby="expense-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <div><span className="eyebrow">{expense.reference}</span><h2 id="expense-title">{expense.concept}</h2></div>
          <button className="icon-button" type="button" aria-label="Cerrar detalle" onClick={onClose}><Icon name="close" /></button>
        </div>
        <div className="drawer-amount"><strong>{eur.format(expense.amount)}</strong><span className={`status-pill status-pill--${expense.status}`}>{statusLabels[expense.status]}</span></div>
        {expense.status === "rejected" && <div className="rejection-box"><strong>Motivo del rechazo</strong><p>{expense.rejectionReason}</p></div>}
        {expense.status === "pending" && <div className="pending-box"><Icon name="clock" size={19} /><p>Este gasto no reduce el saldo contabilizado hasta que se apruebe.</p></div>}
        <dl className="detail-list">
          <div><dt>Fecha</dt><dd>{expense.date}</dd></div>
          <div><dt>Categoría</dt><dd>{expense.category}</dd></div>
          <div><dt>Proveedor</dt><dd>{expense.provider}</dd></div>
          <div><dt>Responsable</dt><dd>{expense.owner}</dd></div>
          <div><dt>Cuenta</dt><dd>{expense.account}</dd></div>
          <div><dt>Actividad</dt><dd>{expense.activity}</dd></div>
          <div><dt>Justificante</dt><dd>{expense.hasReceipt ? <button className="document-link" type="button"><Icon name="paperclip" size={15} />{expense.receiptName ?? "Documento privado"}</button> : "Pendiente de adjuntar"}</dd></div>
        </dl>
        <div className="expense-description">
          <h3>Descripción</h3>
          <p>{expense.description}</p>
          {expense.observations && <><h3>Observaciones</h3><p>{expense.observations}</p></>}
        </div>
        {expense.status === "pending" && (
          <div className="approval-actions">
            <div><p className="eyebrow">Decisión de demostración</p><h3>Revisar gasto pendiente</h3></div>
            {rejecting ? (
              <div className="reject-form">
                <label htmlFor="expense-rejection">Motivo del rechazo</label>
                <textarea id="expense-rejection" value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Indica qué debe corregirse" minLength={5} />
                <div>
                  <button className="button button--secondary" type="button" onClick={() => setRejecting(false)}>Cancelar</button>
                  <button className="button button--danger" type="button" disabled={reason.trim().length < 5} onClick={() => onReject(expense, reason.trim())}>Confirmar rechazo</button>
                </div>
              </div>
            ) : (
              <div className="approval-buttons">
                <button className="button button--secondary button--reject" type="button" onClick={() => setRejecting(true)}><Icon name="close" size={17} />Rechazar</button>
                <button className="button button--primary" type="button" onClick={() => onApprove(expense)}><Icon name="check" size={17} />Aprobar demo</button>
              </div>
            )}
          </div>
        )}
        <div className="history-block">
          <h3>Historial de aprobación</h3>
          <ol>{expense.history.map((item, index) => <li key={item}><span>{index + 1}</span>{item}</li>)}</ol>
        </div>
        <div className="drawer-footer"><button className="button button--secondary" type="button" onClick={onClose}>Cerrar</button><button className="button button--primary" type="button"><Icon name="edit" size={17} />Editar demo</button></div>
      </section>
    </div>
  );
}

function NewExpenseDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useDialog<HTMLElement>(onClose);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validateAndSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const required = [
      ["concept", "El concepto es obligatorio."],
      ["amount", "Indica un importe mayor que cero."],
      ["date", "Selecciona una fecha."],
      ["category", "Selecciona una categoría."],
      ["provider", "Indica el proveedor."],
      ["owner", "Indica la persona responsable."],
      ["account", "Selecciona una cuenta."],
    ] as const;
    const nextErrors: Record<string, string> = {};
    required.forEach(([name, message]) => {
      if (!String(formData.get(name) ?? "").trim()) nextErrors[name] = message;
    });
    if (Number(formData.get("amount")) <= 0) nextErrors.amount = "El importe debe ser mayor que cero.";
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) setSubmitted(true);
  }

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section ref={dialogRef} className="expense-modal" role="dialog" aria-modal="true" aria-labelledby="new-expense-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <div><span className="eyebrow">Tesorería · Demo</span><h2 id="new-expense-title">Nuevo gasto</h2></div>
          <button className="icon-button" type="button" aria-label="Cerrar formulario" onClick={onClose}><Icon name="close" /></button>
        </div>
        {submitted ? (
          <div className="form-complete"><span className="empty-state-icon"><Icon name="check" size={26} /></span><h3>Formulario validado</h3><p>Es una demostración local. No se ha creado ni contabilizado ningún gasto.</p><button className="button button--primary" type="button" onClick={onClose}>Entendido</button></div>
        ) : (
          <form className="expense-form" onSubmit={validateAndSubmit} noValidate>
            {Object.keys(errors).length > 0 && <p className="form-error-summary" role="alert">Revisa los campos marcados antes de continuar.</p>}
            <label><span>Concepto *</span><input name="concept" minLength={3} placeholder="Ej. Material para el ensayo" aria-invalid={Boolean(errors.concept)} /><FieldError message={errors.concept} /></label>
            <label><span>Descripción</span><textarea name="description" rows={3} placeholder="Describe el motivo y alcance del gasto" /></label>
            <div className="form-row"><label><span>Importe *</span><input name="amount" type="number" min="0.01" step="0.01" placeholder="0,00" aria-invalid={Boolean(errors.amount)} /><FieldError message={errors.amount} /></label><label><span>Fecha *</span><input name="date" type="date" aria-invalid={Boolean(errors.date)} /><FieldError message={errors.date} /></label></div>
            <div className="form-row"><label><span>Categoría *</span><select name="category" defaultValue="" aria-invalid={Boolean(errors.category)}><option value="" disabled>Selecciona categoría</option><option>Material</option><option>Actuaciones</option><option>Instalaciones</option><option>Comunicación</option></select><FieldError message={errors.category} /></label><label><span>Proveedor *</span><input name="provider" placeholder="Nombre del proveedor" aria-invalid={Boolean(errors.provider)} /><FieldError message={errors.provider} /></label></div>
            <div className="form-row"><label><span>Responsable *</span><select name="owner" defaultValue="" aria-invalid={Boolean(errors.owner)}><option value="" disabled>Selecciona persona</option><option>Laura Soler</option><option>Joan Martí</option><option>Núria Gil</option><option>Aina Soler</option></select><FieldError message={errors.owner} /></label><label><span>Cuenta económica *</span><select name="account" defaultValue="" aria-invalid={Boolean(errors.account)}><option value="" disabled>Selecciona cuenta</option><option>Cuenta corriente principal</option><option>Tarjeta de tesorería</option><option>Caja de efectivo</option></select><FieldError message={errors.account} /></label></div>
            <label><span>Actividad relacionada</span><input name="activity" placeholder="Opcional" /></label>
            <label className="upload-field"><Icon name="paperclip" size={20} /><span><strong>Adjuntar justificante o factura</strong><small>PDF, JPG o PNG · Zona privada · Demo</small></span><input className="file-input" name="receipt" type="file" accept=".pdf,image/jpeg,image/png" /></label>
            <label><span>Observaciones</span><textarea name="observations" rows={2} placeholder="Información adicional para la persona que revisa" /></label>
            <div className="drawer-footer"><button className="button button--secondary" type="button" onClick={onClose}>Cancelar</button><button className="button button--primary" type="submit">Validar borrador</button></div>
          </form>
        )}
      </section>
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <small className="field-error" role="alert">{message}</small>;
}
