# Historial y reconstrucción de fases

## Evidencia disponible

Al documentar el proyecto se han encontrado dos commits en la historia de `main`:

| Commit | Contenido verificable |
|---|---|
| `033fcff` | Commit inicial; solo añade el README raíz |
| `d8d68d3` | Añade el monorepositorio, `apps/web`, la UI completa, los datos demo y la configuración frontend |

No existen commits separados en `main` para las fases 1, 1.1 y 1.2. Por tanto, las fases se reconstruyen por el resultado observable del código, no por hitos temporales verificables.

## Fase 1 — Frontend inicial

### Objetivo reconstruido

Crear la base visual de COLLA360 y demostrar su estructura SaaS con una colla ficticia.

### Resultado verificable

- monorepositorio npm mediante `apps/*`;
- Next.js App Router;
- React y TypeScript;
- Tailwind CSS integrado mediante PostCSS;
- shell con navegación lateral, cabecera móvil y navegación inferior;
- dashboard con indicadores, agenda, tesorería y avisos;
- datos ficticios centralizados;
- diseño responsive y sistema visual compartido.

## Fase 1.1 — Ampliación funcional y visual

El commit final incorpora las nueve áreas siguientes:

- Dashboard
- Tesorería
- Personas
- Agenda
- Noticias
- Actividades
- Piñas
- Informes
- Configuración

La ampliación es funcional a nivel visual: búsqueda, filtros, drawers, tabs, validaciones, selecciones y cambios de estado local. No añade persistencia ni backend.

## Fase 1.2 — Revisión y cierre del frontend

El cierre visible profundiza especialmente en tesorería:

- listado de gastos;
- búsqueda por texto y filtro por estado;
- detalle de gasto;
- validación de alta;
- aprobación y rechazo local;
- motivo de rechazo;
- historial visual;
- adjunto representado en la UI;
- diferenciación visual entre obligación, saldo, pendientes y movimientos.

No puede verificarse si alguna de estas capacidades se desarrolló literalmente en una subfase separada. Se documentan como estado final del frontend.

## Limitación histórica

No se atribuyen al repositorio fechas internas de sprint, tickets, revisiones o decisiones de diseño no contenidas en Git, código o configuración.
