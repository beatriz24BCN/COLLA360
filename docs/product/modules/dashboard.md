# Dashboard

## Estado

**Demostración implementada.**

## Objetivo

Ofrecer una lectura rápida del estado de la colla y enlaces a asuntos operativos. El objetivo de producto se infiere de la pantalla, pero sus indicadores y prioridades todavía no son una especificación aprobada.

## Información gestionada

- identidad visual de colla;
- persona/rol mostrados;
- eventos y confirmaciones;
- miembros y estado activo;
- resumen económico;
- avisos;
- atención operativa.

Estos datos provienen de objetos demo, no de registros consultados.

## Acciones disponibles

- saludo e identificación de la colla;
- resumen de próxima diada;
- indicadores de miembros, balance, cuotas pendientes y eventos;
- strip de asuntos que requieren atención;
- próximos eventos;
- avisos importantes;
- últimos movimientos económicos;
- pulso de la comunidad;
- enlaces a agenda, tesorería, personas y noticias.

## Estados

- demo;
- tarjeta/aviso informativo;
- asuntos destacados con enlaces.

No existe estado de carga, error, vacío o personalización por usuario.

## Reglas de negocio

No hay reglas aprobadas de cálculo o prioridad. Las cifras, alertas, 87 % de participación y “saludable” son presentación demo. Deberán definirse antes de su uso operativo:

- periodo y zona horaria;
- qué cuenta como evento próximo;
- fórmula de asistencia;
- saldo utilizado;
- cuándo aparece un aviso;
- permisos de cada panel.

## Relaciones

Agrega información visual de agenda, personas, noticias y tesorería. En una versión real dependerá de consultas tenant-scoped de esos módulos, sin crear una entidad Dashboard independiente.

## Permisos propuestos

La visibilidad de cada bloque debe seguir permisos de origen: agenda, directorio, tesorería sensible, avisos o auditoría. No se debe ocultar únicamente con frontend.

## Comportamiento actual

El dashboard combina:

- `DashboardData` devuelto por un objeto local;
- gastos, personas y noticias de datasets compartidos;
- valores adicionales escritos dentro de la vista, como asistencia, cantidad de eventos y pendientes.

La carga usa `Promise.resolve` y no realiza I/O.

## Comportamiento futuro pendiente

- no hay autenticación ni usuario real;
- los indicadores no se calculan desde registros persistidos;
- el “saldo” y las tendencias no provienen de un ledger;
- el botón de avisos no ejecuta una acción;
- las cifras de atención son datos ficticios;
- “salud” o participación no son inferencias operativas.
- el selector y perfil visual no cambian de colla o sesión;
- las consultas y fórmulas requieren validación funcional.

Los indicadores de producto solo se conectarán cuando se aprueben sus fuentes y permisos.
