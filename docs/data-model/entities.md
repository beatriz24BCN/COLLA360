# Entidades iniciales

Ninguna de estas tablas existe todavía. Los atributos son una propuesta inicial, sujeto a revisión antes de la primera migración.

## Colla

Límite organizativo de SaaS.

| Atributo | Tipo propuesto | Notas |
|---|---|---|
| `id` | UUID | PK |
| `slug` | texto | único global, inmutable o controlado |
| `name` | texto | nombre visible |
| `status` | enum | activa/suspendida/archivada |
| `settings` | JSONB | solo preferencias no normalizables |
| `created_at` | timestamptz | |
| `updated_at` | timestamptz | |

## User

Identidad global de acceso; no contiene la ficha castellera.

| Atributo | Tipo propuesto | Notas |
|---|---|---|
| `id` | UUID | PK |
| `email` | texto normalizado | único global |
| `status` | enum | |
| `email_verified_at` | timestamptz | nullable |
| `password_hash` | texto | nullable si hay proveedor externo |
| `created_at` | timestamptz | |
| `updated_at` | timestamptz | |

## Membership

Unión entre `User` y `Colla`.

| Atributo | Tipo propuesto |
|---|---|
| `id` | UUID |
| `user_id` | UUID FK |
| `colla_id` | UUID FK |
| `status` | invitado/activo/suspendido/retirado |
| `joined_at` | timestamptz nullable |
| `left_at` | timestamptz nullable |
| `created_at` | timestamptz |
| `updated_at` | timestamptz |

Restricción: `UNIQUE(user_id, colla_id)`.

## Member

Ficha de persona castellera, siempre dentro de una colla. Puede existir sin `User`.

Campos iniciales sugeridos:

- `id`;
- `colla_id`;
- `membership_id` nullable;
- nombre y apellidos;
- estado;
- posición preferida;
- grupo;
- fecha de incorporación;
- indicador/fecha de nacimiento sensible para menor;
- disponibilidad;
- datos de contacto normalizados;
- relaciones opcionales con tutores mediante `MemberGuardian`;
- timestamps.

Los campos concretos de datos personales y menores requieren una revisión legal/producto antes de migración.

## MemberGuardian

Relación propuesta entre una cuenta o membership de una colla y una ficha de persona representada. No es un `Role` general: concede autorización limitada sobre objetos concretos.

| Atributo | Tipo propuesto | Notas |
|---|---|---|
| `id` | UUID | PK |
| `colla_id` | UUID | FK de tenant |
| `guardian_membership_id` | UUID | membership representante |
| `member_id` | UUID | persona representada |
| `relationship` | texto/enum pendiente | vínculo o función; vocabulario por aprobar |
| `status` | enum | pendiente/activo/suspendido/revocado |
| `scope` | estructura limitada | lectura, avisos, RSVP u otras capacidades aprobadas |
| `valid_from` | timestamptz | inicio |
| `valid_until` | timestamptz | fin opcional |
| `granted_by` | UUID | actor que otorgó; FK tenant cuando corresponda |
| `created_at` | timestamptz | |
| `updated_at` | timestamptz | |

Un tutor puede tener varias relaciones activas, una por menor. No puede representarse mediante texto libre ni mediante el único `membership_id` opcional de `Member`.

Restricciones documentales propuestas:

- `UNIQUE(colla_id, guardian_membership_id, member_id)` para evitar duplicados;
- `guardian_membership_id` y `member_id` deben pertenecer a la misma colla mediante FKs compuestas;
- la relación activa debe tener un alcance explícito;
- no se presume tutela legal: debe existir un proceso de verificación por definir;
- el menor no puede autorizarse por nombre de tutor mostrado en UI;
- revocar la relación elimina acceso futuro, sin borrar eventos históricos.

## Role

Rol definido dentro de una colla.

- `id`;
- `colla_id`;
- `name`;
- `slug`;
- descripción;
- indicador de rol del sistema;
- timestamps.

Restricción: `UNIQUE(colla_id, slug)`.

## Permission

Catálogo global estable.

- `id`;
- `code`, único;
- descripción;
- timestamps.

Los permisos se consultan por código estable; su activación no debe depender de texto visible de UI.

## MembershipRole

- `id`;
- `colla_id`;
- `membership_id`;
- `role_id`;
- fechas de asignación/retiro;
- actor asignador;
- timestamps.

Restricción: membership y rol deben pertenecer a la misma colla.

## RolePermission

- `id`;
- `colla_id`;
- `role_id`;
- `permission_id`;
- actor;
- timestamps.

Restricción: no duplicar `(role_id, permission_id)`.

## AuditEvent

- `id`;
- `colla_id`;
- `actor_user_id` nullable;
- `actor_type` o indicador de sistema/servicio, además del actor humano;
- `membership_id` nullable;
- `subject_user_id` nullable cuando la acción afecta a otra identidad;
- `action`;
- `result`: `succeeded`, `denied`, `failed` o `validation_failed`;
- `resource_type`;
- `resource_id`;
- `resource_colla_id` coincidente con `colla_id` cuando exista;
- `request_id`;
- `effective_permissions`: snapshot mínimo de permisos relevantes, si corresponde;
- `effective_roles`: snapshot mínimo, si corresponde;
- `ip_hash` o contexto técnico mínimo y aprobado;
- `metadata` limitado;
- `occurred_at` y `created_at`.

`membership_id` debe enlazar con la misma `colla_id` mediante clave compuesta. Los eventos son append-only: el rol de escritura podrá insertar, pero no actualizar ni borrar eventos ordinarios. La estrategia técnica exacta de inmutabilidad, retención y archivo queda pendiente.

## Entidades futuras por módulo

No forman parte de la primera migración, pero derivan de la UI:

- Event, Attendance;
- Activity, Registration;
- Expense, ExpenseApproval;
- Account, Obligation, Payment, LedgerEntry;
- Document;
- NewsPost, ReadReceipt;
- PinyaStructure, PinyaVersion, PinyaAssignment.

Se diseñarán cuando se aprueben sus reglas.
