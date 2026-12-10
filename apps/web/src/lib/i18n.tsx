"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "es" | "ca";

type Copy = Record<string, Record<Locale, string>>;

const copy = {
  // Global
  demo: { es: "Datos de demostración", ca: "Dades de demostració" },
  demoShort: { es: "Demo", ca: "Demo" },
  demoOnly: { es: "Solo demo", ca: "Només demo" },
  skip: { es: "Saltar al contenido", ca: "Anar al contingut" },
  home: { es: "Inicio", ca: "Inici" },
  agenda: { es: "Agenda", ca: "Agenda" },
  action: { es: "Acción", ca: "Acció" },
  notices: { es: "Avisos", ca: "Avisos" },
  more: { es: "Más", ca: "Més" },
  people: { es: "Personas", ca: "Persones" },
  treasury: { es: "Tesorería", ca: "Tresoreria" },
  activities: { es: "Actividades", ca: "Activitats" },
  news: { es: "Noticias", ca: "Notícies" },
  pinyas: { es: "Piñas", ca: "Pinyes" },
  reports: { es: "Informes", ca: "Informes" },
  settings: { es: "Configuración", ca: "Configuració" },
  participate: { es: "Participar", ca: "Participar" },
  organize: { es: "Organizar", ca: "Organitzar" },
  manage: { es: "Gestionar", ca: "Gestionar" },
  analyze: { es: "Analizar", ca: "Analitzar" },
  administer: { es: "Administrar", ca: "Administrar" },
  open: { es: "Abrir", ca: "Obrir" },
  close: { es: "Cerrar", ca: "Tancar" },
  cancel: { es: "Cancelar", ca: "Cancel·lar" },
  back: { es: "Atrás", ca: "Enrere" },
  continue: { es: "Continuar", ca: "Continuar" },
  read: { es: "Leer", ca: "Llegir" },
  pending: { es: "Pendiente", ca: "Pendent" },
  active: { es: "Activo", ca: "Actiu" },
  inactive: { es: "Inactivo", ca: "Inactiu" },
  search: { es: "Buscar", ca: "Cercar" },
  confirm: { es: "Confirmar", ca: "Confirmar" },
  savedLocal: { es: "Comprobación correcta. No se han guardado datos.", ca: "Comprovació correcta. No s’han desat dades." },
  demoNotice: {
    es: "Las respuestas y cambios de esta pantalla son locales.",
    ca: "Les respostes i els canvis d’aquesta pantalla són locals.",
  },

  // Shell
  brandHome: { es: "COLLA360, ir al inicio", ca: "COLLA360, anar a l’inici" },
  demoWorkspace: { es: "Espacio de trabajo", ca: "Espai de treball" },
  activeColla: { es: "Colla activa en la demostración", ca: "Colla activa a la demostració" },
  mainNavigation: { es: "Navegación principal", ca: "Navegació principal" },
  mobileNavigation: { es: "Navegación móvil principal", ca: "Navegació mòbil principal" },
  openNotices: { es: "Abrir avisos", ca: "Obrir avisos" },
  quickActions: { es: "Abrir acciones rápidas", ca: "Obrir accions ràpides" },
  openMore: { es: "Abrir más secciones", ca: "Obrir més seccions" },
  closeActions: { es: "Cerrar acciones", ca: "Tancar accions" },
  closeMore: { es: "Cerrar más secciones", ca: "Tancar més seccions" },
  allSections: { es: "Todas las secciones", ca: "Totes les seccions" },
  whatToDo: { es: "¿Qué quieres hacer?", ca: "Què vols fer?" },
  contextualAction: { es: "Acción contextual", ca: "Acció contextual" },
  availableDemoActions: {
    es: "Acciones disponibles en esta versión visual de demostración.",
    ca: "Accions disponibles en aquesta versió visual de demostració.",
  },
  openPreferences: { es: "Abrir preferencias de Laura Soler", ca: "Obrir preferències de la Laura Soler" },
  visualDemo: { es: "Versión visual de demostración.", ca: "Versió visual de demostració." },
  growing: { es: "COLLA360 está creciendo", ca: "COLLA360 està creixent" },

  // Dashboard
  morningLaura: { es: "Buenos días, Laura", ca: "Bon dia, Laura" },
  dashboardIntro: {
    es: "Tu día a día casteller, ordenado por lo que tienes que hacer ahora.",
    ca: "El teu dia a dia casteller, ordenat pel que has de fer ara.",
  },
  personalDemo: { es: "Vista personal de demostración", ca: "Vista personal de demostració" },
  nextCommitment: { es: "Tu próximo compromiso", ca: "El teu pròxim compromís" },
  reviewRespond: { es: "Revisar y responder", ca: "Revisar i respondre" },
  forYou: { es: "Para ti", ca: "Per a tu" },
  pendingTasks: { es: "Lo que tienes pendiente", ca: "El que tens pendent" },
  respond: { es: "Responder", ca: "Respondre" },
  seeNotice: { es: "Ver aviso", ca: "Veure avís" },
  seeQuota: { es: "Ver cuota", ca: "Veure quota" },
  upcomingCalendar: { es: "Próximo calendario", ca: "Proper calendari" },
  collaAgenda: { es: "Agenda de la colla", ca: "Agenda de la colla" },
  importantInfo: { es: "Información importante", ca: "Informació important" },
  collaNotices: { es: "Avisos de la colla", ca: "Avisos de la colla" },
  all: { es: "Todos", ca: "Tots" },
  generalView: { es: "Vista general", ca: "Vista general" },
  collaInfo: { es: "Información de la colla", ca: "Informació de la colla" },
  showFigures: { es: "Mostrar cifras", ca: "Mostrar xifres" },
  figuresCaveat: {
    es: "Las cifras agregadas no son una fuente operativa ni están aprobadas como indicadores.",
    ca: "Les xifres agregades no són una font operativa ni estan aprovades com a indicadors.",
  },
  membersDemo: { es: "Miembros registrados en la demo", ca: "Membres registrats a la demo" },
  activeDemo: { es: "Activos en la demo", ca: "Actius a la demo" },
  summaryCommitments: { es: "Compromisos del resumen", ca: "Compromisos del resum" },

  // Agenda
  agendaDescription: {
    es: "Encuentra el próximo compromiso y responde desde el móvil o consulta el calendario.",
    ca: "Troba el proper compromís i respon des del mòbil o consulta el calendari.",
  },
  list: { es: "Lista", ca: "Llista" },
  calendar: { es: "Calendario", ca: "Calendari" },
  upcoming: { es: "Próximos", ca: "Propers" },
  history: { es: "Histórico", ca: "Històric" },
  previousMonth: { es: "Mes anterior", ca: "Mes anterior" },
  nextMonth: { es: "Mes siguiente", ca: "Mes següent" },
  demoMonth: { es: "Mes demo", ca: "Mes demo" },
  agendaDemo: {
    es: "Las respuestas solo duran en esta pantalla y no registran asistencia real.",
    ca: "Les respostes només duren en aquesta pantalla i no registren assistència real.",
  },
  yourResponseDemo: { es: "Tu respuesta en esta demo", ca: "La teva resposta en aquesta demo" },
  noResponse: { es: "Sin responder", ca: "Sense respondre" },
  yes: { es: "Voy", ca: "Hi vaig" },
  maybe: { es: "Quizás", ca: "Potser" },
  no: { es: "No voy", ca: "No hi vaig" },
  responseLocal: { es: "Respuesta local seleccionada", ca: "Resposta local seleccionada" },
  notSent: { es: "No se ha enviado ni registrado.", ca: "No s’ha enviat ni registrat." },
  realAttendance: { es: "Asistencia real", ca: "Assistència real" },
  notRegisteredDemo: { es: "no registrada en esta demo", ca: "no registrada en aquesta demo" },

  // People
  peopleTitle: { es: "Personas y miembros", ca: "Persones i membres" },
  peopleDescription: {
    es: "Un directorio de demostración con perfiles básicos y detalles solo para esta sesión.",
    ca: "Un directori de demostració amb perfils bàsics i detalls només per a aquesta sessió.",
  },
  activeData: { es: "Activos en datos demo", ca: "Actius en dades demo" },
  averageDemo: { es: "Asistencia media demo", ca: "Assistència mitjana demo" },
  minorProfiles: { es: "Perfiles de menor ficticios", ca: "Perfils de menors ficticis" },
  rolesDemo: { es: "Roles representados en la demo", ca: "Rols representats a la demo" },
  searchPerson: { es: "Buscar nombre, posición o rol", ca: "Cercar nom, posició o rol" },
  noMatches: { es: "No hay coincidencias", ca: "No hi ha coincidències" },
  trySearch: { es: "Prueba otro nombre, rol o grupo.", ca: "Prova un altre nom, rol o grup." },
  contactInfo: { es: "Información de contacto", ca: "Informació de contacte" },
  recentAttendance: { es: "Asistencia reciente", ca: "Assistència recent" },

  // Notices
  noticesTitle: { es: "Avisos de la colla", ca: "Avisos de la colla" },
  noticesDescription: {
    es: "Lo importante para ti, con una acción clara y sin mezclar leer con confirmar.",
    ca: "L’important per a tu, amb una acció clara i sense barrejar llegir amb confirmar.",
  },
  noticesRecent: { es: "Comunicaciones recientes", ca: "Comunicacions recents" },
  openNotice: { es: "Abrir aviso", ca: "Obrir avís" },
  markRead: { es: "Marcar como leído localmente", ca: "Marcar com a llegit localment" },
  confirmReceipt: { es: "Confirmar recepción local", ca: "Confirmar recepció local" },
  noticeOpened: {
    es: "Aviso abierto, todavía no marcado como leído",
    ca: "Avís obert, encara no marcat com a llegit",
  },
  readLocal: { es: "Aviso marcado como leído localmente", ca: "Avís marcat com a llegit localment" },
  confirmedLocal: { es: "Recepción confirmada localmente", ca: "Recepció confirmada localment" },

  // Treasury
  treasuryTitle: { es: "Tesorería", ca: "Tresoreria" },
  mySituation: { es: "Mi situación", ca: "La meva situació" },
  summary: { es: "Resumen", ca: "Resum" },
  expenses: { es: "Gastos", ca: "Despeses" },
  fees: { es: "Cuotas", ca: "Quotes" },
  newExpense: { es: "Nuevo gasto", ca: "Despesa nova" },
  personalTreasuryDemo: { es: "Vista personal ilustrativa.", ca: "Vista personal il·lustrativa." },
  reviewExpense: { es: "Revisar gasto", ca: "Revisar despesa" },
  preparedReview: { es: "Captura lista para revisión", ca: "Captura llesta per a revisió" },

  // Settings
  settingsTitle: { es: "Configuración personal", ca: "Configuració personal" },
  personalPreferences: { es: "Preferencias personales", ca: "Preferències personals" },
  preferredLanguage: { es: "Idioma personal preferido", ca: "Idioma personal preferit" },
  displayName: { es: "Nombre visible", ca: "Nom visible" },
  importantNotices: { es: "Avisos importantes", ca: "Avisos importants" },
  representedPeople: { es: "Personas representadas", ca: "Persones representades" },
  helpPrivacy: { es: "Ayuda y privacidad", ca: "Ajuda i privacitat" },
  languageHelp: {
    es: "La preferencia se aplica a la interfaz durante esta sesión demo.",
    ca: "La preferència s’aplica a la interfície durant aquesta sessió demo.",
  },

  // Structures
  pinyaTitle: { es: "Diseño de piñas", ca: "Disseny de pinyes" },
  pinyaDescription: {
    es: "Una lectura visual de posiciones, funciones y personas, preparada para móvil.",
    ca: "Una lectura visual de posicions, funcions i persones, preparada per a mòbil.",
  },
  findPerson: { es: "Localizar a una persona por nombre", ca: "Localitzar una persona pel nom" },
  selectPosition: { es: "Selecciona una posición", ca: "Selecciona una posició" },
  zoneStructure: { es: "Zona castellera", ca: "Zona castellera" },
} satisfies Copy;

type CopyKey = keyof typeof copy;

const contentCopy: Record<string, string> = {
  "Cambio de hora para la Diada d’Hivern": "Canvi d’hora per a la Diada d’Hivern",
  "La concentración se adelanta a las 12:00. El orden de actuación y el punto de encuentro se mantienen.": "La concentració s’avança a les 12:00. L’ordre d’actuació i el punt de trobada es mantenen.",
  "La Diada d’Hivern mantiene la actuación a las 12:30. La concentración del grupo se adelanta a las 12:00 en la Plaça Major. Revisa tu respuesta en la agenda si todavía está pendiente.": "La Diada d’Hivern manté l’actuació a les 12:30. La concentració del grup s’avança a les 12:00 a la Plaça Major. Revisa la teva resposta a l’agenda si encara està pendent.",
  "Circular de diciembre y calendario de ensayos": "Circular de desembre i calendari d’assajos",
  "Consulta los horarios especiales, el cierre de inscripciones del sopar y los ensayos generales del mes.": "Consulta els horaris especials, el tancament d’inscripcions del sopar i els assajos generals del mes.",
  "La circular de diciembre reúne los ensayos, las actuaciones y el cierre de inscripciones. Este comunicado requiere lectura, pero no modifica por sí mismo una respuesta o una inscripción.": "La circular de desembre reuneix els assajos, les actuacions i el tancament d’inscripcions. Aquest comunicat requereix lectura, però no modifica per si mateix una resposta o una inscripció.",
  "Últimas plazas para el sopar de germanor": "Darreres places per al sopar de germanor",
  "Quedan 14 plazas disponibles. La opción infantil se puede solicitar durante la inscripción.": "Queden 14 places disponibles. L’opció infantil es pot sol·licitar durant la inscripció.",
  "El sopar de germanor continúa abierto con plazas disponibles. La reserva, el cobro y cualquier opción infantil son procesos que deben confirmarse por separado.": "El sopar de germanor continua obert amb places disponibles. La reserva, el cobrament i qualsevol opció infantil són processos que s’han de confirmar per separat.",
  "Revisar mi respuesta": "Revisar la meva resposta",
  "Confirmar lectura": "Confirmar lectura",
  "Ver actividad": "Veure activitat",
  "Cambio de horario": "Canvi d’horari",
  "Comunicado": "Comunicat",
  "Aviso": "Avís",
  "Martes y jueves": "Dimarts i dijous",
  "Tarde y fines de semana": "Tarda i caps de setmana",
  "Todo el fin de semana": "Tot el cap de setmana",
  "Viernes y domingos": "Divendres i diumenges",
  "Jueves y fines de semana": "Dijous i caps de setmana",
  "Temporalmente no disponible": "Temporalment no disponible",
  "Viernes por la tarde": "Divendres a la tarda",
  "Contacto del tutor": "Contacte del tutor",
  "Responsable de actividades": "Responsable d’activitats",
  "Castellera": "Castellera",
  "Casteller": "Casteller",
  "Piña": "Pinya",
  "Activo": "Actiu",
  "Inactivo": "Inactiu",
  "Ensayo": "Assaig",
  "Actuación": "Actuació",
  "Actividad": "Activitat",
  "Pendiente": "Pendent",
  "Aprobado": "Aprovat",
  "Rechazado": "Rebutjat",
  "Borrador": "Esborrany",
  "Pagada": "Pagada",
  "Parcial": "Parcial",
  "Exenta": "Exempta",
  "Material": "Material",
  "Actuaciones": "Actuacions",
  "Instalaciones": "Instal·lacions",
  "Comunicación": "Comunicació",
  "Revisión anual del material de ensayo": "Revisió anual del material d’assaig",
  "Alquiler de autocar para la Diada d’Hivern": "Lloguer d’autocar per a la Diada d’Hivern",
  "Servicios de imprenta para circular": "Serveis d’impremta per a la circular",
  "Cenas de equipo técnico": "Sopars de l’equip tècnic",
  "Alquiler del local": "Lloguer del local",
  "Inspección, limpieza y reposición de equipamiento utilizado en los ensayos.": "Inspecció, neteja i reposició de l’equipament utilitzat als assajos.",
  "Traslado colectivo de la colla para la actuación del 6 de diciembre.": "Trasllat col·lectiu de la colla per a l’actuació del 6 de desembre.",
  "Impresión de la circular mensual y cartelería informativa del local.": "Impressió de la circular mensual i cartelleria informativa del local.",
  "Cena de coordinación del equipo técnico tras la asamblea.": "Sopar de coordinació de l’equip tècnic després de l’assemblea.",
  "Cuota mensual de uso y mantenimiento del local social.": "Quota mensual d’ús i manteniment del local social.",
  "Comida": "Àpat",
  "Excursión": "Excursió",
  "Formación": "Formació",
  "Gratuito": "Gratuït",
};

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: CopyKey) => string;
  content: (text?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("es");

  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem("colla360-locale");
      if (savedLocale === "es" || savedLocale === "ca") {
        requestAnimationFrame(() => setLocale(savedLocale));
      }
    } catch {
      // Storage can be unavailable in privacy-restricted contexts; the session still works.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const changeLocale = useCallback((nextLocale: Locale) => {
    setLocale(nextLocale);
    try {
      window.localStorage.setItem("colla360-locale", nextLocale);
    } catch {
      // The in-memory preference remains usable when persistent storage is unavailable.
    }
  }, []);

  const value = useMemo(
    () => ({
      locale,
      setLocale: changeLocale,
      t: (key: CopyKey) => copy[key][locale],
      content: (text = "") => locale === "ca" ? contentCopy[text] ?? text : text,
    }),
    [changeLocale, locale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useI18n must be used within LanguageProvider");
  return context;
}
