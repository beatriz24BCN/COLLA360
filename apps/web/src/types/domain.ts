export type IconName =
  | "home"
  | "calendar"
  | "people"
  | "wallet"
  | "activity"
  | "pinya"
  | "report"
  | "settings"
  | "menu"
  | "close"
  | "bell"
  | "chevron-right"
  | "arrow-up-right"
  | "arrow-down-right"
  | "clock"
  | "map-pin"
  | "check"
  | "search"
  | "plus"
  | "sun"
  | "moon"
  | "users"
  | "sparkles"
  | "file"
  | "shield"
  | "news"
  | "filter"
  | "download"
  | "more"
  | "paperclip"
  | "mail"
  | "phone"
  | "edit"
  | "eye"
  | "lock";

export type SectionId =
  | "agenda"
  | "personas"
  | "tesoreria"
  | "actividades"
  | "pinyas"
  | "informes"
  | "configuracion"
  | "noticias";

export interface NavigationItem {
  id: SectionId | "inicio";
  label: string;
  href: string;
  icon: IconName;
}

export interface EventSummary {
  id: string;
  kind: "Ensayo" | "Actuación" | "Actividad";
  title: string;
  date: string;
  dateLabel: string;
  time: string;
  location: string;
  attendanceConfirmed: number;
  attendanceExpected: number;
  responseDeadline?: string;
  personalResponse?: AttendanceResponse;
}

export interface TreasuryMovement {
  id: string;
  concept: string;
  category: string;
  dateLabel: string;
  amount: number;
  type: "income" | "expense";
}

export interface TreasurySummary {
  balance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  pendingFees: number;
  pendingFeesMembers: number;
}

export interface DashboardNotice {
  id: string;
  title: string;
  description: string;
  dateLabel: string;
  tone: "info" | "warning" | "success";
}

export interface DashboardData {
  collaName: string;
  periodLabel: string;
  membersCount: number;
  activeMembersCount: number;
  nextEvents: EventSummary[];
  treasury: TreasurySummary;
  movements: TreasuryMovement[];
  notices: DashboardNotice[];
}

export interface ModuleDefinition {
  id: SectionId;
  eyebrow: string;
  title: string;
  description: string;
  icon: IconName;
  capabilities: string[];
}

export type AttendanceResponse = "confirmed" | "maybe" | "declined" | "pending";

export interface PersonProfile {
  id: string;
  initials: string;
  name: string;
  role: string;
  position: string;
  group: string;
  status: "active" | "inactive";
  isMinor: boolean;
  email: string;
  phone: string;
  attendanceRate: number;
  availability: string;
  guardian?: string;
  joinedAt: string;
}

export interface AgendaEvent {
  id: string;
  type: "Ensayo" | "Actuación" | "Actividad";
  title: string;
  date: string;
  dateLabel: string;
  time: string;
  location: string;
  status: "scheduled" | "changed" | "cancelled";
  confirmed: number;
  maybe: number;
  declined: number;
  capacity: number;
  relatedActivity?: string;
}

export interface NewsPost {
  id: string;
  title: string;
  excerpt: string;
  detail?: string;
  category: "Comunicado" | "Cambio de horario" | "Aviso";
  requirement?: "information" | "read" | "response" | "action";
  actionLabel?: string;
  relatedHref?: string;
  publishedAt: string;
  author: string;
  featured?: boolean;
}

export type ExpenseStatus =
  | "draft"
  | "submitted"
  | "pending"
  | "changes_requested"
  | "approved"
  | "rejected";
export type AccountingStatus = "not_posted" | "posted" | "reversed";

export interface Expense {
  id: string;
  reference: string;
  concept: string;
  description: string;
  amountCents: number;
  date: string;
  category: string;
  provider: string;
  owner: string;
  ownerId: string;
  account: string;
  activity: string;
  status: ExpenseStatus;
  accountingStatus: AccountingStatus;
  hasReceipt: boolean;
  receiptName?: string;
  observations?: string;
  rejectionReason?: string;
  history: string[];
}

export type FeeAssignmentStatus =
  | "pending"
  | "partial"
  | "paid"
  | "overdue"
  | "exempt"
  | "cancelled"
  | "pending_confirmation";

export interface FeeAssignment {
  id: string;
  definitionId: string;
  memberId: string;
  member: string;
  concept: string;
  period: string;
  expectedAmount: number;
  exemptAmount: number;
  collectedAmount: number;
  outstandingAmount: number;
  dueDate: string;
  status: FeeAssignmentStatus;
  receiptAvailable: boolean;
}

export type PaymentStatus = "pending_confirmation" | "confirmed" | "unallocated" | "reversed";

export interface PaymentAllocation {
  id: string;
  paymentId: string;
  feeAssignmentId: string;
  amount: number;
}

export interface TreasuryPayment {
  id: string;
  memberId: string;
  member: string;
  amount: number;
  currency: "EUR";
  effectiveDate: string;
  method: "transfer" | "cash" | "card" | "other";
  reference: string;
  account: string;
  status: PaymentStatus;
  allocationIds: string[];
  hasReceipt: boolean;
}

export interface EconomicMovement {
  id: string;
  date: string;
  concept: string;
  amount: number;
  currency: "EUR";
  direction: "income" | "expense";
  sourceType: "payment" | "expense" | "adjustment";
  sourceId?: string;
  status: "pending" | "posted" | "reconciled";
}

export interface ReconciliationItem {
  id: string;
  label: string;
  amount: number;
  kind: "unreflected" | "unregistered" | "unidentified" | "explained";
  state: "pending" | "explained";
  evidence?: string;
}

export interface TreasuryReconciliation {
  id: string;
  account: string;
  cutoffDate: string;
  accountedBalance: number;
  bankBalance: number;
  difference: number;
  status: "open" | "closed";
  items: ReconciliationItem[];
}

export interface TreasuryData {
  currency: "EUR";
  period: string;
  scope: "colla";
  accountedBalance: number;
  bankBalance: number;
  pendingApproval: number;
  pendingFees: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  expenses: Expense[];
  fees: FeeAssignment[];
  payments: TreasuryPayment[];
  allocations: PaymentAllocation[];
  movements: EconomicMovement[];
  reconciliation: TreasuryReconciliation;
  categorySpending: Array<{ category: string; amount: number; budget: number }>;
}

export interface PinyaPosition {
  id: string;
  x: number;
  y: number;
  role: string;
  member?: string;
  initials?: string;
}
