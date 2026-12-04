import type { ModuleDefinition, NavigationItem } from "@/types/domain";

export const navigationItems: NavigationItem[] = [
  { id: "inicio", label: "Inicio", href: "/", icon: "home" },
  { id: "noticias", label: "Noticias", href: "/noticias", icon: "news" },
  { id: "agenda", label: "Agenda", href: "/agenda", icon: "calendar" },
  { id: "personas", label: "Personas", href: "/personas", icon: "people" },
  { id: "tesoreria", label: "Tesorería", href: "/tesoreria", icon: "wallet" },
  { id: "actividades", label: "Actividades", href: "/actividades", icon: "activity" },
  { id: "pinyas", label: "Piñas", href: "/pinyas", icon: "pinya" },
  { id: "informes", label: "Informes", href: "/informes", icon: "report" },
  { id: "configuracion", label: "Configuración", href: "/configuracion", icon: "settings" },
];

export const navigationGroups = [
  {
    id: "participar",
    label: "Participar",
    items: navigationItems.filter((item) => ["inicio", "agenda", "noticias", "actividades"].includes(item.id)),
  },
  {
    id: "organizar",
    label: "Organizar",
    items: navigationItems.filter((item) => ["personas", "pinyas"].includes(item.id)),
  },
  {
    id: "gestionar",
    label: "Gestionar",
    items: navigationItems.filter((item) => item.id === "tesoreria"),
  },
  {
    id: "analizar",
    label: "Analizar",
    items: navigationItems.filter((item) => item.id === "informes"),
  },
  {
    id: "administrar",
    label: "Administrar",
    items: navigationItems.filter((item) => item.id === "configuracion"),
  },
] as const;

export const moduleDefinitions: Record<string, ModuleDefinition> = {
  noticias: {
    id: "noticias",
    eyebrow: "Comunidad",
    title: "Noticias y comunicados",
    description: "Toda la información relevante de la colla en un espacio único.",
    icon: "news",
    capabilities: ["Comunicados", "Cambios de horario", "Preferencias de notificación"],
  },
  agenda: {
    id: "agenda",
    eyebrow: "Organización",
    title: "Agenda de la colla",
    description:
      "Ensayos, actuaciones y eventos de la colla en un único calendario compartido.",
    icon: "calendar",
    capabilities: ["Calendario de ensayos", "Actuaciones y ubicaciones", "Confirmación de asistencia"],
  },
  personas: {
    id: "personas",
    eyebrow: "Comunidad",
    title: "Personas y miembros",
    description:
      "Perfiles, disponibilidad, roles y datos de contacto organizados por colla.",
    icon: "people",
    capabilities: ["Directorio de miembros", "Disponibilidad", "Historial de asistencia"],
  },
  tesoreria: {
    id: "tesoreria",
    eyebrow: "Gestión económica",
    title: "Tesorería",
    description:
      "Control de ingresos, gastos, cuotas y justificantes con trazabilidad económica.",
    icon: "wallet",
    capabilities: ["Movimientos económicos", "Cuotas de socios", "Aprobaciones y justificantes"],
  },
  actividades: {
    id: "actividades",
    eyebrow: "Participación",
    title: "Actividades",
    description:
      "Una base única para inscripciones, comidas, participantes y pagos asociados.",
    icon: "activity",
    capabilities: ["Inscripciones", "Comidas y aforos", "Pagos de actividades"],
  },
  pinyas: {
    id: "pinyas",
    eyebrow: "Organización castellera",
    title: "Piñas",
    description:
      "Diseños visuales de estructuras con posiciones y asignaciones versionadas.",
    icon: "pinya",
    capabilities: ["Editor visual", "Asignación de posiciones", "Versiones de estructuras"],
  },
  informes: {
    id: "informes",
    eyebrow: "Análisis",
    title: "Informes",
    description:
      "Indicadores operativos y económicos claros, preparados para exportar.",
    icon: "report",
    capabilities: ["Asistencia", "Balance mensual", "Exportación CSV, Excel y PDF"],
  },
  configuracion: {
    id: "configuracion",
    eyebrow: "Administración",
    title: "Configuración de la colla",
    description:
      "Preferencias del espacio, roles, permisos y personalización por colla.",
    icon: "settings",
    capabilities: ["Datos de la colla", "Roles y permisos", "Preferencias visuales"],
  },
};
