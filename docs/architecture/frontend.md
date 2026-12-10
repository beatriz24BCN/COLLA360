# Arquitectura frontend

## Stack existente

- Next.js 16 con App Router;
- React 19;
- TypeScript estricto;
- CSS global y Tailwind CSS 4;
- ESLint y `tsc`.

## Organización implementada

```text
apps/web/src/
├── app/                 # Rutas y layout
├── components/
│   ├── brand/
│   ├── dashboard/
│   ├── layout/
│   └── ui/
├── features/
│   ├── activities/
│   ├── agenda/
│   ├── dashboard/
│   ├── demo/
│   ├── modules/
│   ├── news/
│   ├── people/
│   ├── reports/
│   ├── settings/
│   ├── structures/
│   └── treasury/
├── lib/
└── types/
```

## Componentes compartidos

- `AppShell`: compone sidebar, cabecera móvil y contenido.
- `Sidebar`: navegación de escritorio y selector visual de colla.
- `MobileHeader`: menú lateral móvil.
- `MobileBottomNavigation`: acceso a Inicio, Agenda, Acción, Avisos y Más. Las secciones del menú Más usan navegación completa para cerrar de forma segura el overlay y su estado `inert` antes de cargar otra ruta.
- `Brand`: identidad COLLA360.
- `PageHeading`: título, contexto y acción.
- `DemoBadge`: señalización de contenido ficticio.
- `Icon`: catálogo SVG.
- `useDialog`: Escape, trap de foco y restauración.
- `DemoTreasuryService`: frontera demo entre páginas y datos de Tesorería; permite sustituir el origen sin propagar el dataset por las vistas.

## Sistema visual

La UI usa tokens CSS:

| Grupo | Tokens principales |
|---|---|
| Azul | `--blue-950` a `--blue-50` |
| Acción coral | `--coral`, `--coral-dark`, `--coral-soft` |
| Estado correcto | `--green`, `--green-soft` |
| Advertencia | `--amber`, `--amber-soft` |
| Error | `--red`, `--red-soft` |
| Texto | `--ink`, `--muted`, `--subtle` |
| Superficies | `--surface`, `--surface-soft`, `--canvas` |
| Forma | radios de 10, 16 y 22 px |

Tipografía: stack de sistema con `Inter` como primera opción. No se descarga una fuente web en el proyecto actual.

## Responsive

El CSS se organiza Mobile First:

- base hasta 480 px;
- ajustes desde 480 px;
- layouts medios desde 680 px;
- navegación y grids de escritorio desde 1024 px;
- sidebar ampliado desde 1340 px.

En móvil existe cabecera, menú desplegable y navegación inferior fija. En escritorio domina el sidebar de 258/276 px.

La interfaz está diseñada para 320, 375, 390, 768, 1024 y 1440 px. Las tablas económicas se convierten en tarjetas o filas verticales antes de introducir scroll horizontal. Las barras móviles no utilizan `backdrop-filter`; se mantiene una superficie casi opaca para evitar composición GPU borrosa durante el scroll del dashboard.

## Accesibilidad implementada

- `skip-link`;
- `lang="es"`;
- idioma `es`/`ca` persistido localmente con la clave `colla360-locale`;
- navegación semántica;
- `aria-current`;
- `aria-expanded` y `aria-controls`;
- labels para formularios;
- mensajes `role="status"` y `role="alert"`;
- diálogos con `role="dialog"` y `aria-modal`;
- gestión de foco en drawers/modales;
- `:focus-visible`;
- tablas semánticas;
- `prefers-reduced-motion`.

No se ha documentado una auditoría formal de WCAG ni tests automáticos de accesibilidad.

## Integración futura con API

Se añadirá progresivamente:

- cliente HTTP centralizado;
- tipos de respuesta;
- errores consistentes;
- estados de carga;
- invalidación de caché;
- revalidación tras mutaciones;
- separación de Server Components y Client Components;
- autenticación y colla activa sin confiar en UI.

Ninguna de estas piezas existe todavía.

Tesorería ya separa obligaciones, pagos, aplicaciones, gastos, movimientos y conciliaciones. Los importes demo se expresan en céntimos y siempre acompañan una moneda. La vista no autoriza ni contabiliza operaciones reales.
