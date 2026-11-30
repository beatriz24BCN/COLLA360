import type { DashboardData } from "@/types/domain";
import { demoTreasury } from "@/features/demo/demo-datasets";

export const demoDashboardData: DashboardData = {
  collaName: "Colla Blaugrana",
  periodLabel: "Noviembre 2026",
  membersCount: 148,
  activeMembersCount: 126,
  nextEvents: [
    {
      id: "evt-rehearsal-1",
      kind: "Ensayo",
      title: "Ensayo general",
      dateLabel: "Jue, 3 dic",
      time: "20:00 – 22:00",
      location: "Local social · Pista principal",
      attendanceConfirmed: 74,
      attendanceExpected: 92,
    },
    {
      id: "evt-performance-1",
      kind: "Actuación",
      title: "Diada d’Hivern",
      dateLabel: "Dom, 6 dic",
      time: "12:30",
      location: "Plaça Major · Sant Martí",
      attendanceConfirmed: 58,
      attendanceExpected: 80,
    },
  ],
  treasury: {
    balance: demoTreasury.accountedBalance,
    monthlyIncome: demoTreasury.monthlyIncome,
    monthlyExpenses: demoTreasury.monthlyExpenses,
    pendingFees: demoTreasury.pendingFees,
    pendingFeesMembers: 21,
  },
  movements: [
    {
      id: "mov-1",
      concept: "Cuota anual · 8 miembros",
      category: "Cuotas",
      dateLabel: "Hoy, 12:14",
      amount: 480,
      type: "income",
    },
    {
      id: "mov-2",
      concept: "Material para faixa",
      category: "Material",
      dateLabel: "Ayer, 18:42",
      amount: 128.5,
      type: "expense",
    },
    {
      id: "mov-3",
      concept: "Subvención local",
      category: "Subvenciones",
      dateLabel: "29 nov",
      amount: 1800,
      type: "income",
    },
    {
      id: "mov-4",
      concept: "Alquiler de local",
      category: "Instalaciones",
      dateLabel: "28 nov",
      amount: 650,
      type: "expense",
    },
  ],
  notices: [
    {
      id: "notice-1",
      title: "Revisión de asistencia",
      description: "Hay 12 confirmaciones pendientes para la actuación del domingo.",
      dateLabel: "Hace 20 min",
      tone: "warning",
    },
    {
      id: "notice-2",
      title: "Cuotas recibidas",
      description: "El 82 % de las cuotas de noviembre ya están registradas.",
      dateLabel: "Hoy",
      tone: "success",
    },
    {
      id: "notice-3",
      title: "Documento disponible",
      description: "Se ha publicado la circular de la Diada d’Hivern.",
      dateLabel: "Ayer",
      tone: "info",
    },
  ],
};

export async function getDemoDashboardData(): Promise<DashboardData> {
  return Promise.resolve(demoDashboardData);
}
