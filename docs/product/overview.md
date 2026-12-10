# Panorama funcional

## Modelo actual

Las nueve áreas comparten una colla de demostración, “Colla Blaugrana”, y una persona ficticia, “Laura Soler”. La UI presenta la experiencia como un espacio de administración, pero no contiene sesión ni selector de colla funcional.

Los datos se originan en:

- `apps/web/src/features/demo/demo-datasets.ts`;
- `apps/web/src/features/dashboard/demo-data.ts`;
- constantes internas de cada vista.

Tesorería accede al dataset mediante `DemoTreasuryService`, manteniendo la frontera necesaria para sustituirlo posteriormente por servicios HTTP.

Las interacciones se guardan solo en estado React de cada componente. Al recargar o navegar fuera del componente, los cambios locales se pierden.
La preferencia de idioma es la única excepción: se conserva localmente en el navegador.

## Rutas

| Ruta | Módulo |
|---|---|
| `/` | Dashboard |
| `/agenda` | Agenda |
| `/personas` | Personas |
| `/tesoreria` | Tesorería |
| `/actividades` | Actividades |
| `/noticias` | Noticias |
| `/pinyas` | Piñas |
| `/informes` | Informes |
| `/configuracion` | Configuración |

Una ruta `[section]` sirve actualmente la configuración y devuelve 404 para secciones desconocidas.

## Tipos de dominio

Los tipos TypeScript cubren:

- navegación;
- eventos y respuestas;
- personas;
- noticias;
- gastos y estados económicos;
- cuotas;
- resumen de tesorería;
- posiciones de piña.

Son contratos visuales, no modelos SQLAlchemy ni garantías de persistencia.

## Convenciones de producto demostradas por la UI

- los datos delicados y las decisiones económicas se presentan como trazables;
- los importes se muestran en EUR;
- los menores y tutores reciben tratamiento visual específico;
- los módulos distinguen contenido principal, pendientes y métricas;
- la interfaz prioriza móvil y conserva una navegación de escritorio;
- las acciones demo se etiquetan como tales.
