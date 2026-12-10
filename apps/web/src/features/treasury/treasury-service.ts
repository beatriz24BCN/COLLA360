import type {
  Expense,
  FeeAssignment,
  TreasuryData,
  TreasuryPayment,
} from "@/types/domain";

export interface TreasurySummary {
  outstandingFees: number;
  overdueFees: number;
  pendingConfirmation: number;
  unallocatedPayments: number;
  pendingReviews: number;
  approvedNotPosted: number;
  reconciliationDifference: number;
}

export interface TreasuryService {
  getSnapshot(): Promise<TreasuryData>;
}

export class DemoTreasuryService implements TreasuryService {
  constructor(private readonly snapshot: TreasuryData) {}

  getSnapshot() {
    return Promise.resolve(structuredClone(this.snapshot));
  }
}

export function money(cents: number, locale: "es" | "ca", maximumFractionDigits = 2) {
  return new Intl.NumberFormat(locale === "ca" ? "ca-ES" : "es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: maximumFractionDigits,
    maximumFractionDigits,
  }).format(cents / 100);
}

export function periodLabel(period: string, locale: "es" | "ca") {
  const [year, month] = period.split("-").map(Number);
  if (!year || !month) return period;
  return new Intl.DateTimeFormat(locale === "ca" ? "ca-ES" : "es-ES", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function getTreasurySummary(data: TreasuryData): TreasurySummary {
  return {
    outstandingFees: data.fees
      .filter((fee) => fee.period <= data.period)
      .reduce((total, fee) => total + fee.outstandingAmount, 0),
    overdueFees: data.fees
      .filter((fee) => fee.status === "overdue")
      .reduce((total, fee) => total + fee.outstandingAmount, 0),
    pendingConfirmation: data.payments
      .filter((payment) => payment.status === "pending_confirmation")
      .reduce((total, payment) => total + payment.amount, 0),
    unallocatedPayments: data.payments
      .filter((payment) => payment.status === "unallocated")
      .reduce((total, payment) => total + payment.amount, 0),
    pendingReviews: data.expenses.filter((expense) =>
      ["submitted", "pending"].includes(expense.status),
    ).length,
    approvedNotPosted: data.expenses.filter(
      (expense) => expense.status === "approved" && expense.accountingStatus === "not_posted",
    ).length,
    reconciliationDifference: data.reconciliation.difference,
  };
}

export function getPersonalFees(data: TreasuryData, memberId = "member-demo") {
  return data.fees.filter((fee) => fee.memberId === memberId);
}

export function getPersonalPayments(data: TreasuryData, memberId = "member-demo") {
  return data.payments.filter((payment) => payment.memberId === memberId);
}

export function findDuplicatePayment(
  payments: TreasuryPayment[],
  candidate: Pick<TreasuryPayment, "memberId" | "amount" | "effectiveDate" | "reference">,
) {
  return payments.find(
    (payment) =>
      payment.status !== "reversed" &&
      payment.memberId === candidate.memberId &&
      payment.amount === candidate.amount &&
      (payment.effectiveDate === candidate.effectiveDate ||
        (candidate.reference.trim() &&
          payment.reference.toLocaleLowerCase() === candidate.reference.trim().toLocaleLowerCase())),
  );
}

export function expenseStatusLabel(status: Expense["status"], locale: "es" | "ca") {
  const labels: Record<Expense["status"], [string, string]> = {
    draft: ["Borrador", "Esborrany"],
    submitted: ["Presentado", "Presentat"],
    pending: ["En revisión", "En revisió"],
    changes_requested: ["Cambios solicitados", "Canvis sol·licitats"],
    approved: ["Aprobado", "Aprovat"],
    rejected: ["Rechazado", "Rebutjat"],
  };
  return labels[status][locale === "ca" ? 1 : 0];
}

export function feeStatusLabel(status: FeeAssignment["status"], locale: "es" | "ca") {
  const labels: Record<FeeAssignment["status"], [string, string]> = {
    pending: ["Pendiente", "Pendent"],
    partial: ["Parcialmente pagada", "Parcialment pagada"],
    paid: ["Pagada", "Pagada"],
    overdue: ["Vencida", "Vençuda"],
    exempt: ["Exenta", "Exempta"],
    cancelled: ["Cancelada", "Cancel·lada"],
    pending_confirmation: ["Pendiente de confirmar", "Pendent de confirmar"],
  };
  return labels[status][locale === "ca" ? 1 : 0];
}
