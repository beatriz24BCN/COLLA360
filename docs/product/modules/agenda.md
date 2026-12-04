# Agenda

## Estado

**Demostración implementada.**

## Objetivo

Planificar ensayos, actuaciones y eventos y recoger respuestas o asistencia de los miembros. La demo muestra un calendario visual, no una agenda operativa.

## Información gestionada

- calendario visual de diciembre de 2026;
- indicadores de ensayo, actuación y actividad;
- listado de próximos y vista histórica;
- estado del evento;
- lugar, horario y aforo;
- resumen de respuestas;
- RSVP: voy, quizás, no voy.

## Acciones disponibles

- cambiar entre calendario e histórico;
- elegir RSVP local.

Los botones de mes y edición visible no ejecutan acciones funcionales.

## Estados

El tipo visual contempla:

- evento: `scheduled`, `changed`, `cancelled`;
- respuesta: `confirmed`, `maybe`, `declined`, `pending`.

La vista no aplica una máquina de estados ni distingue RSVP de asistencia real. La vista histórica invierte datos y no aplica un criterio de fecha real.

## Reglas de negocio por confirmar

- RSVP frente a check-in real;
- fecha límite de cambio;
- si “quizás” cuenta como previsto;
- creación/modificación por roles;
- capacidad, lista de espera y overbooking;
- cancelación y notificación;
- zona horaria y recurrencia;
- asistencia parcial o tardía;
- tutor respondiendo por menor.

## Cálculo de asistencia

No existe cálculo real actual. Una propuesta a validar es:

```text
asistencia % = asistencias confirmadas / eventos elegibles × 100
```

Deben decidirse ausencias justificadas, cancelaciones, quizás, participantes no requeridos, ensayos frente a actuaciones y periodo. El frontend solo muestra porcentajes ficticios.

## Relaciones

- un evento pertenece a una colla;
- los participantes son members;
- RSVP/asistencia puede tener historial y actor;
- una actuación puede relacionarse con piña, actividad, transporte o pagos solo si se confirma cada vínculo;
- los tutores necesitan `MemberGuardian` activo para actuar sobre un menor.

## Permisos propuestos

- ver agenda;
- crear/editar/cancelar;
- responder por sí mismo;
- responder en representación;
- gestionar participantes;
- registrar asistencia;
- exportar/analizar historial.

## Comportamiento actual y limitaciones

- los días y marcadores del calendario están codificados;
- los botones de mes anterior, siguiente y hoy no tienen handler;
- las respuestas se guardan solo en estado React;
- no hay fecha/hora con zona horaria;
- no hay recurrencia;
- no hay edición ni cancelación;
- no hay notificaciones ni auditoría;
- no hay restricciones de aforo o permisos.

## Comportamiento futuro pendiente

Los eventos, asistentes y respuestas deberán ser tenant-scoped. Una respuesta se modelará como relación entre evento y miembro, con última respuesta auditada y política definida para cambios.
