# Auditoría

## Estado

La UI muestra historiales de texto en gastos demo. No existe auditoría de base de datos.

## AuditEvent propuesto

Cada evento incluirá, como mínimo:

- `colla_id`;
- `actor_user_id`, si existe;
- tipo de actor: usuario, sistema, job o soporte;
- `membership_id`, si existe;
- snapshot mínimo de roles y permisos efectivos cuando influyan en la decisión;
- acción;
- tipo e ID del recurso;
- tenant del recurso;
- fecha UTC;
- `request_id`;
- metadatos mínimos;
- resultado: `succeeded`, `denied`, `failed` o `validation_failed`;
- contexto técnico mínimo aprobado.

## Operaciones a auditar

- cambios de membership;
- asignación de roles;
- cambios sensibles de configuración;
- creación y transición de gastos;
- contabilización y reversión;
- acceso o descarga de documento sensible;
- acceso a datos de menor;
- exportaciones;
- conciliaciones;
- revocación de sesión.

## Inmutabilidad

Los eventos se añadirán dentro de la misma transacción que la operación cuando sea posible y no se sobrescribirán. Si una corrección es necesaria, se crea un nuevo evento.

Técnicamente se propone:

- tabla con acceso INSERT al rol de aplicación;
- sin UPDATE ni DELETE ordinarios;
- FK compuesta de membership, recurso y tenant cuando exista;
- secuencia o UUID inmutable;
- evento original enlazado en correcciones;
- permisos de lectura separados de escritura;
- retención, archivo y exportación aprobados.

Los intentos denegados que contengan datos sensibles no deben persistir el objeto completo; solo identificadores mínimos y motivo seguro.

## Privacidad

No guardar contraseñas, tokens, cookies, contenido de documentos ni payloads completos con PII.

Para accesos a menores o documentos sensibles, registrar actor, objeto, alcance y resultado. No confundir un historial textual de la demo con esta auditoría.

Un rechazo de negocio aprobado, por ejemplo un gasto rechazado, es la acción realizada con resultado técnico `succeeded`; el estado o decisión concreta se conserva en el evento/metadata mínima. `denied` se reserva para falta de autorización.
