"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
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
      <p className="sr-only" role="status" aria-live="polite">{decisionNotice}</p>

      <div className="treasury-alert">
        <span className="treasury-alert-icon"><Icon name="shield" size={18} /></span>
        <div>
          <strong>Saldo contabilizado: {eur.format(data.accountedBalance)}</strong>
          <p>Los {eur.format(pendingApproval)} pendientes de aprobación no reducen este saldo.</p>
        </div>
        <Link href="/informes" className="text-link">Ver explicación <Icon name="chevron-right" size={15} /></Link>
      </div>

      <div className="segmented-tabs" role="group" aria-label="Secciones de tesorería">
        {([
          ["overview", "Resumen"],
          ["expenses", "Gastos"],
          ["fees", "Cuotas"],
          ["reports", "Informes"],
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
                aria-pressed={filter === status}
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
              <caption className="sr-only">Cuotas de noviembre, importes esperados y cobrados</caption>
              <thead><tr><th>Persona</th><th>Periodo</th><th>Esperado</th><th>Cobrado</th><th>Estado</th></tr></thead>
              <tbody>
                {data.fees.map((fee) => (
                  <tr key={fee.id}>
                    <th scope="row">{fee.member}</th>
                    <td data-label="Periodo">{fee.period}</td>
                    <td data-label="Esperado">{eur.format(fee.expected)}</td>
                    <td data-label="Cobrado">{eur.format(fee.paid)}</td>
                    <td data-label="Estado"><span className={`status-pill status-pill--${fee.status}`}>{fee.status === "paid" ? "Pagada" : fee.status === "partial" ? "Parcial" : fee.status === "exempt" ? "Exenta" : "Pendiente"}</span></td>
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
                  <span><strong>{expense.concept}</strong><small>{expense.provider} · {expense.category} · {expense.owner}</small></span>
                </span>
              </th>
              <td className="expense-date" data-label="Fecha">{expense.date}</td>
              <td data-label="Estado"><span className={`status-pill status-pill--${expense.status}`}>{statusLabels[expense.status]}</span></td>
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
  const dialogRef = useDialog<HTMLElement>(onClose);
  const [rejecting, setRejecting] = useState(false);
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
          <div><dt>Justificante</dt><dd>{expense.hasReceipt ? <span className="document-link"><Icon name="paperclip" size={15} />{expense.receiptName ?? "Documento privado"}</span> : "Pendiente de adjuntar"}</dd></div>
        </dl>
        <div className="expense-description">
          <h3>Descripción</h3>
          <p>{expense.description}</p>
          {expense.observations && <><h3>Observaciones</h3><p>{expense.observations}</p></>}
        </div>
        {expense.status === "pending" && (
          <div className="approval-actions">
            <div>
              <p className="eyebrow">Decisión local de demostración</p>
              <h3>Revisar gasto pendiente</h3>
              <p>La decisión solo cambia este estado en tu navegador: no contabiliza, notifica ni envía datos.</p>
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
                  placeholder="Indica qué debe corregirse"
                  minLength={5}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(rejectionError)}
                  aria-describedby={rejectionError ? "expense-rejection-error expense-rejection-help" : "expense-rejection-help"}
                />
                <small id="expense-rejection-help">Mínimo 5 caracteres. Solo se conservará en esta demo local.</small>
                {rejectionError && <small className="field-error" id="expense-rejection-error" role="alert">{rejectionError}</small>}
                <div>
                  <button className="button button--secondary" type="button" onClick={() => { setRejecting(false); setRejectionError(""); }}>Cancelar</button>
                  <button className="button button--danger" type="submit">Confirmar rechazo local</button>
                </div>
              </form>
            ) : (
              <div className="approval-buttons">
                <button className="button button--secondary button--reject" type="button" onClick={() => setRejecting(true)}><Icon name="close" size={17} />Rechazar localmente</button>
                <button className="button button--primary" type="button" onClick={() => onApprove(expense)}><Icon name="check" size={17} />Aprobar localmente</button>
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
  const dialogRef = useDialog<HTMLElement>(onClose);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef("");
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const completeHeadingRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [completed, setCompleted] = useState<"draft" | "validated" | null>(null);
  const [values, setValues] = useState(initialExpenseForm);
  const [receipt, setReceipt] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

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
    if (values.concept.trim().length < 3) nextErrors.concept = "Escribe un concepto de al menos 3 caracteres.";
    if (!values.amount || Number(values.amount) <= 0) nextErrors.amount = "El importe debe ser mayor que cero.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) focusFirstError(nextErrors);
    return !Object.keys(nextErrors).length;
  }

  function validateStepTwo() {
    const nextErrors: Record<string, string> = {};
    if (!values.date) nextErrors.date = "Selecciona una fecha.";
    if (!values.category) nextErrors.category = "Selecciona una categoría.";
    if (!values.provider.trim()) nextErrors.provider = "Indica el proveedor.";
    if (!values.owner) nextErrors.owner = "Indica la persona responsable.";
    if (!values.account) nextErrors.account = "Selecciona una cuenta.";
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

  function validateDraft() {
    if (validateStepOne()) setCompleted("draft");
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
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section ref={dialogRef} className="expense-modal" role="dialog" aria-modal="true" aria-labelledby="new-expense-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <div><span className="eyebrow">Tesorería · Captura local</span><h2 id="new-expense-title">Nuevo gasto</h2></div>
          <button className="icon-button" type="button" aria-label="Cerrar formulario" onClick={onClose}><Icon name="close" /></button>
        </div>
        {completed ? (
          <div className="form-complete" role="status" aria-live="polite">
            <span className="empty-state-icon"><Icon name="check" size={26} /></span>
            <h3 ref={completeHeadingRef} tabIndex={-1}>{completed === "draft" ? "Datos esenciales validados" : "Captura local validada"}</h3>
            <p>Demostración solamente. No se ha subido el archivo, enviado el gasto, creado un registro ni contabilizado ningún importe.</p>
            <button className="button button--primary" type="button" onClick={onClose}>Entendido</button>
          </div>
        ) : (
          <>
            <div className="panel-heading">
              <div><p className="panel-eyebrow">Paso {step} de 2</p><h3 ref={stepHeadingRef} tabIndex={-1}>{step === 1 ? "Datos esenciales" : "Datos para la revisión"}</h3></div>
              <span className="demo-only-label">Solo local</span>
            </div>
            <p>Los datos y el justificante permanecen únicamente en este formulario de demostración.</p>
            {step === 1 ? (
              <form className="expense-form" onSubmit={continueFlow} noValidate>
                {Object.values(errors).some(Boolean) && <p className="form-error-summary" role="alert">Revisa los campos marcados antes de continuar.</p>}
                <label htmlFor="expense-concept">
                  <span>Concepto <span aria-hidden="true">*</span></span>
                  <input id="expense-concept" name="concept" minLength={3} required aria-required="true" value={values.concept} onChange={(event) => updateValue("concept", event.target.value)} placeholder="Ej. Material para el ensayo" aria-invalid={Boolean(errors.concept)} aria-describedby={fieldDescription("concept")} />
                  <FieldError name="concept" message={errors.concept} />
                </label>
                <label htmlFor="expense-amount">
                  <span>Importe <span aria-hidden="true">*</span></span>
                  <input id="expense-amount" name="amount" type="number" inputMode="decimal" min="0.01" step="0.01" required aria-required="true" value={values.amount} onChange={(event) => updateValue("amount", event.target.value)} placeholder="0,00" aria-invalid={Boolean(errors.amount)} aria-describedby={fieldDescription("amount")} />
                  <FieldError name="amount" message={errors.amount} />
                </label>
                <div>
                  <label className="upload-field" htmlFor="expense-receipt">
                    <Icon name="paperclip" size={20} />
                    <span><strong>{receipt ? "Cambiar justificante" : "Adjuntar justificante o factura"}</strong><small>PDF, JPG o PNG · Vista previa local · No se sube</small></span>
                    <input ref={fileInputRef} className="file-input" id="expense-receipt" name="receipt" type="file" accept=".pdf,image/jpeg,image/png" aria-describedby="expense-receipt-help" onChange={(event) => selectReceipt(event.target.files?.[0] ?? null)} />
                  </label>
                  <small id="expense-receipt-help">Opcional. El archivo solo se muestra en esta sesión del navegador.</small>
                </div>
                {receipt && (
                  <div className="attachment-preview">
                    {previewUrl && receipt.type.startsWith("image/") && <Image src={previewUrl} width={320} height={220} unoptimized alt={`Vista previa de ${receipt.name}`} />}
                    {previewUrl && receipt.type === "application/pdf" && <iframe src={previewUrl} title={`Vista previa de ${receipt.name}`} />}
                    <div><strong>{receipt.name}</strong><small>{receipt.type || "Archivo"} · {Math.max(1, Math.round(receipt.size / 1024))} KB · Local</small></div>
                    <button className="button button--secondary" type="button" onClick={removeReceipt}><Icon name="close" size={15} />Eliminar</button>
                  </div>
                )}
                <div className="drawer-footer">
                  <button className="button button--secondary" type="button" onClick={onClose}>Cancelar</button>
                  <button className="button button--secondary" type="button" onClick={validateDraft}>Validar datos esenciales</button>
                  <button className="button button--primary" type="submit">Continuar <Icon name="chevron-right" size={16} /></button>
                </div>
              </form>
            ) : (
              <form className="expense-form" onSubmit={validateFullDraft} noValidate>
                {Object.values(errors).some(Boolean) && <p className="form-error-summary" role="alert">Completa los campos obligatorios de este paso.</p>}
                <div className="form-row">
                  <label htmlFor="expense-date"><span>Fecha <span aria-hidden="true">*</span></span><input id="expense-date" name="date" type="date" required aria-required="true" value={values.date} onChange={(event) => updateValue("date", event.target.value)} aria-invalid={Boolean(errors.date)} aria-describedby={fieldDescription("date")} /><FieldError name="date" message={errors.date} /></label>
                  <label htmlFor="expense-category"><span>Categoría <span aria-hidden="true">*</span></span><select id="expense-category" name="category" required aria-required="true" value={values.category} onChange={(event) => updateValue("category", event.target.value)} aria-invalid={Boolean(errors.category)} aria-describedby={fieldDescription("category")}><option value="" disabled>Selecciona categoría</option><option>Material</option><option>Actuaciones</option><option>Instalaciones</option><option>Comunicación</option></select><FieldError name="category" message={errors.category} /></label>
                </div>
                <div className="form-row">
                  <label htmlFor="expense-provider"><span>Proveedor <span aria-hidden="true">*</span></span><input id="expense-provider" name="provider" required aria-required="true" value={values.provider} onChange={(event) => updateValue("provider", event.target.value)} placeholder="Nombre del proveedor" aria-invalid={Boolean(errors.provider)} aria-describedby={fieldDescription("provider")} /><FieldError name="provider" message={errors.provider} /></label>
                  <label htmlFor="expense-owner"><span>Responsable <span aria-hidden="true">*</span></span><select id="expense-owner" name="owner" required aria-required="true" value={values.owner} onChange={(event) => updateValue("owner", event.target.value)} aria-invalid={Boolean(errors.owner)} aria-describedby={fieldDescription("owner")}><option value="" disabled>Selecciona persona</option><option>Laura Soler</option><option>Joan Martí</option><option>Núria Gil</option><option>Aina Soler</option></select><FieldError name="owner" message={errors.owner} /></label>
                </div>
                <div className="form-row">
                  <label htmlFor="expense-account"><span>Cuenta económica <span aria-hidden="true">*</span></span><select id="expense-account" name="account" required aria-required="true" value={values.account} onChange={(event) => updateValue("account", event.target.value)} aria-invalid={Boolean(errors.account)} aria-describedby={fieldDescription("account")}><option value="" disabled>Selecciona cuenta</option><option>Cuenta corriente principal</option><option>Tarjeta de tesorería</option><option>Caja de efectivo</option></select><FieldError name="account" message={errors.account} /></label>
                  <label htmlFor="expense-activity"><span>Actividad relacionada</span><input id="expense-activity" name="activity" value={values.activity} onChange={(event) => updateValue("activity", event.target.value)} placeholder="Opcional" /></label>
                </div>
                <label htmlFor="expense-description"><span>Descripción</span><textarea id="expense-description" name="description" rows={3} value={values.description} onChange={(event) => updateValue("description", event.target.value)} placeholder="Describe el motivo y alcance del gasto" /></label>
                <label htmlFor="expense-observations"><span>Observaciones</span><textarea id="expense-observations" name="observations" rows={2} value={values.observations} onChange={(event) => updateValue("observations", event.target.value)} placeholder="Información adicional para la persona que revisa" /></label>
                <div className="drawer-footer">
                  <button className="button button--secondary" type="button" onClick={() => { setStep(1); setErrors({}); requestAnimationFrame(() => stepHeadingRef.current?.focus()); }}>Atrás</button>
                  <button className="button button--primary" type="submit">Validar captura local</button>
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
