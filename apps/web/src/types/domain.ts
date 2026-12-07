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

export type ExpenseStatus = "draft" | "pending" | "approved" | "rejected";

export interface Expense {
  id: string;
  reference: string;
  concept: string;
  description: string;
  amount: number;
  date: string;
  category: string;
  provider: string;
  owner: string;
  account: string;
  activity: string;
  status: ExpenseStatus;
  hasReceipt: boolean;
  receiptName?: string;
  observations?: string;
  rejectionReason?: string;
  history: string[];
}

export interface FeeSummary {
  id: string;
  member: string;
  period: string;
  expected: number;
  paid: number;
  status: "pending" | "partial" | "paid" | "exempt";
}

export interface TreasuryData {
  accountedBalance: number;
  bankBalance: number;
  pendingApproval: number;
  pendingFees: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  expenses: Expense[];
  fees: FeeSummary[];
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
