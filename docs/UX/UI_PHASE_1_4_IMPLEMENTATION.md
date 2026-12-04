# COLLA360 — Implementación UX/UI Fase 1.4

## Estado

Implementación frontend completada sobre la aplicación existente. Este documento describe el estado real del código al cierre de la fase y no sustituye ni modifica la [propuesta original](UI_PHASE_1_4_PROPOSAL.md).

## Entregas implementadas

### Navegación global

- cinco entradas móviles: Inicio, Agenda, Acción, Avisos y Más;
- acción contextual basada únicamente en destinos existentes;
- máximo de tres opciones rápidas;
- menú Más con Personas, Tesorería, Actividades, Noticias, Piñas, Informes y Configuración;
- sidebar agrupado por Participar, Organizar, Gestionar, Analizar y Administrar;
- estado activo programático y textual;
- cierre con Escape, trap de foco, retorno de foco, bloqueo de scroll y elementos de fondo inertes en overlays.

### Dashboard personal

- escritorio recupera la composición visual anterior: hero casteller, cuatro indicadores, strip operativo y grilla principal;
- móvil conserva el recorrido personal compacto;
- contexto personal;
- próximo compromiso;
- máximo de tres acciones pendientes;
- avisos con enlace a su origen;
- actividad relevante;
- indicadores secundarios bajo expansión;
- indicadores de escritorio no financieros; importes, contactos y movimientos personales no se muestran en el resumen;
- aviso de demostración explícito.

### Agenda

- lista como vista inicial;
- Próximos, Todos e Histórico;
- calendario como vista alternativa;
- navegación de mes funcional;
- mes correcto en cada evento;
- controles RSVP de 44 px;
- estado `aria-pressed`;
- detalle ampliable;
- distinción explícita entre respuesta local y asistencia real no registrada.

### Tesorería híbrida

- captura progresiva en dos pasos;
- selección local de justificante;
- vista previa de imágenes y PDF;
- nombre, tamaño, eliminación y sustitución;
- importe y concepto en el primer paso;
- campos avanzados conservados en el segundo paso;
- datos conservados al cambiar de paso;
- errores asociados a campos;
- foco en el primer error y en el estado final;
- revisión de gasto con documento, estado e historial;
- aprobación/rechazo claramente locales;
- tablas semánticas en escritorio;
- cards/responsive rows con los mismos datos en móvil;
- exportaciones no disponibles presentadas como demo, sin botones que aparenten generar archivos.

### Resto de módulos

- Personas: métricas explicadas, perfiles ficticios y advertencias de que no existe autorización real.
- Actividades: inscripción local, contador coherente dentro de la sesión y separación de pago.
- Noticias: estados pendiente, leído y confirmado localmente.
- Piñas: selector textual accesible además del mapa visual y estado local explícito.
- Informes: alternativa textual de series y exportación marcada como no disponible.
- Configuración: preferencias personales y de colla separadas, sin persistencia falsa.

## Componentes reutilizados y adaptados

No se han añadido dependencias.

Se reutilizaron:

- `AppShell`;
- `Brand`;
- `Icon`;
- `PageHeading`;
- `DemoBadge`;
- `useDialog`.

Las responsabilidades propuestas se resolvieron dentro de componentes existentes para evitar una capa innecesaria:

| Responsabilidad UX | Implementación |
|---|---|
| Acción contextual | `ActionPanel` en navegación móvil |
| Menú Más | `MorePanel` en navegación móvil |
| Header contextual | estructura existente de `MobileHeader` y shell |
| Próximo compromiso y acciones | `DashboardView` |
| Estado y RSVP | `AgendaView` |
| Captura de gasto | `NewExpenseDialog` |
| Revisión de gasto | `ExpenseDetail` |
| Registro responsive | `ExpenseTable` semántico con adaptación CSS |
| Archivo local | estado de `NewExpenseDialog` y `attachment-preview` |
| Estados vacíos/error | componentes existentes de cada vista |

## Accesibilidad y responsive

Cambios aplicados:

- foco visible reforzado;
- overlays con Escape, trap, retorno y fondo inerte;
- menu cerrado ya no conserva nodos tabulables;
- errores con IDs, `aria-describedby`, `aria-invalid` y `aria-required`;
- estados de grupos con `aria-pressed`;
- tablas de gastos y cuotas con caption y encabezados;
- transformación de tablas a registros móviles;
- alternativa textual a gráficos;
- estados con texto e icono;
- controles táctiles ampliados;
- safe areas;
- overlays con `100dvh`;
- fuentes de control de 16 px;
- contraste de tokens semánticos reforzado;
- diseño revisado para 320, 375, 768 px y escritorio mediante breakpoints y reglas CSS.

No se declara conformidad WCAG completa. Falta verificación manual con navegador y lector de pantalla.

## Comportamiento que sigue siendo demo

- respuestas RSVP;
- asistencia visual;
- inscripciones;
- lectura/confirmación de comunicados;
- preferencias;
- asignaciones de piña;
- captura de gasto;
- aprobación/rechazo;
- métricas e informes;
- exportaciones;

No hay backend, autenticación, almacenamiento de archivos, persistencia ni permisos reales en esta fase.

## Decisiones que continúan pendientes

- acciones contextual por roles reales;
- RSVP frente a asistencia real;
- representación tutor-menor;
- reglas técnicas de piñas;
- modelo económico y transiciones contables;
- permisos de revisión/aprobación;
- campos obligatorios definitivos para gastos;
- documentos privados;
- conciliación, sobrepagos y devoluciones;
- fórmulas de indicadores;
- exportaciones reales.

## Verificación ejecutada

Resultados al cierre:

- `npm run lint`: correcto.
- `npm run typecheck`: correcto.
- `npm run build`: correcto.
- `git diff --check`: correcto.
- pruebas unitarias/E2E: no existe suite configurada.
- Playwright: no instalado; no se instalaron dependencias.
- rutas verificadas con Next.js en producción:
  - `/`
  - `/agenda`
  - `/personas`
  - `/tesoreria`
  - `/actividades`
  - `/noticias`
  - `/pinyas`
  - `/informes`
  - `/configuracion`
  - 404 para `/no-existe`.

La revisión responsive se realizó mediante código, composición CSS y breakpoints. No se fabricaron resultados de pruebas visuales de navegador.

## Archivos principales

- `apps/web/src/components/layout/mobile-navigation.tsx`
- `apps/web/src/components/layout/sidebar.tsx`
- `apps/web/src/lib/navigation.ts`
- `apps/web/src/lib/use-dialog.ts`
- `apps/web/src/features/dashboard/dashboard-view.tsx`
- `apps/web/src/features/agenda/agenda-view.tsx`
- `apps/web/src/features/treasury/treasury-view.tsx`
- vistas de personas, actividades, noticias, piñas, informes y configuración;
- `apps/web/src/app/globals.css`.

La propuesta original `docs/UX/UI_PHASE_1_4_PROPOSAL.md` no se modifica.
