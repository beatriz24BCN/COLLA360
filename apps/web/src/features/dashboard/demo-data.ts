import type { DashboardData } from "@/types/domain";
import { demoTreasury } from "@/features/demo/demo-datasets";

export const demoDashboardData: DashboardData = {
  collaName: "Colla Blaugrana",
  periodLabel: "Situación demo · 7 dic 2026",
  membersCount: 148,
  activeMembersCount: 126,
  nextEvents: [
    {
      id: "event-1",
      kind: "Ensayo",
      title: "Ensayo general",
      date: "2026-12-03",
      dateLabel: "Jue, 3 dic",
      time: "20:00 – 22:00",
      location: "Local social · Pista principal",
      attendanceConfirmed: 74,
      attendanceExpected: 92,
      responseDeadline: "3 dic, 18:00",
      personalResponse: "pending",
    },
    {
      id: "event-2",
      kind: "Actuación",
      title: "Diada d’Hivern",
      date: "2026-12-06",
      dateLabel: "Dom, 6 dic",
      time: "12:30",
      location: "Plaça Major · Sant Martí",
      attendanceConfirmed: 58,
      attendanceExpected: 80,
      responseDeadline: "5 dic, 20:00",
      personalResponse: "pending",
    },
    {
      id: "event-3",
      kind: "Actividad",
      title: "Sopar de germanor",
      date: "2026-12-12",
      dateLabel: "Sáb, 12 dic",
      time: "21:00",
      location: "Restaurant La Nansa",
      attendanceConfirmed: 42,
      attendanceExpected: 56,
      responseDeadline: "10 dic, 20:00",
      personalResponse: "pending",
    },
  ],
  treasury: {
    balance: demoTreasury.accountedBalance / 100,
    monthlyIncome: demoTreasury.monthlyIncome / 100,
    monthlyExpenses: demoTreasury.monthlyExpenses / 100,
    pendingFees: demoTreasury.pendingFees / 100,
    pendingFeesMembers: 21,
  },
  movements: [
    {
      id: "mov-1",
      concept: "Cuota anual · 8 miembros",
      category: "Cuotas",
      dateLabel: "4 dic, 12:14",
      amount: 480,
      type: "income",
    },
    {
      id: "mov-2",
      concept: "Material para faixa",
      category: "Material",
      dateLabel: "3 dic, 18:42",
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
      description: "Hay 12 respuestas pendientes para la actuación del domingo.",
      dateLabel: "4 dic, 11:20",
      tone: "warning",
    },
    {
      id: "notice-2",
      title: "Cuotas recibidas",
      description: "El 82 % de las cuotas de noviembre ya están registradas.",
      dateLabel: "4 dic",
      tone: "success",
    },
    {
      id: "notice-3",
      title: "Documento disponible",
      description: "Se ha publicado la circular de la Diada d’Hivern.",
      dateLabel: "3 dic",
      tone: "info",
    },
  ],
};

export async function getDemoDashboardData(): Promise<DashboardData> {
  return Promise.resolve(demoDashboardData);
}
