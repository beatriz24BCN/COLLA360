# Roles y permisos

## Modelo propuesto

```mermaid
erDiagram
    MEMBERSHIP ||--o{ MEMBERSHIP_ROLE : tiene
    ROLE ||--o{ MEMBERSHIP_ROLE : asignado_a
    ROLE ||--o{ ROLE_PERMISSION : agrupa
    PERMISSION ||--o{ ROLE_PERMISSION : concede
```

## Roles

Los roles pertenecen a una colla. Los nombres comerciales de ejemplo no constituyen una lista aprobada:

- administrador;
- junta;
- tesorería;
- coordinación técnica;
- miembro.

## Permisos iniciales sugeridos

```text
colla.read
colla.manage
members.read
members.manage
members.sensitive.read
events.read
events.manage
attendance.respond
treasury.read
treasury.manage
expenses.create
expenses.approve
documents.read
documents.manage
audit.read
exports.create
```

La lista es una propuesta de catálogo. No está implementada.

## Reglas

- un membership puede tener varios roles;
- un permiso se concede mediante roles;
- los permisos se evalúan en backend;
- una colla puede definir roles propios;
- el rol efectivo no se confía al token durante toda su vigencia;
- cambios de membership o rol exigen invalidación o reevaluación;
- aprobar gastos puede requerir separación de funciones.

## Autorización por objeto

Los permisos de acción no reemplazan el alcance:

```text
usuario
→ membership activa
→ roles y permisos
→ colla de la operación
→ objeto y propietario
→ reglas adicionales del dominio
```

Casos que requieren autorización por objeto:

- perfil propio frente a perfil de terceros;
- tutor sobre un `Member` concreto;
- gasto creado por el actor;
- documento asociado al recurso;
- cuota o pago de una persona;
- asistencia o inscripción propia;
- exportación limitada por colla, periodo y categoría.

Un `members.read` global y un scope vacío no conceden automáticamente acceso a contactos, menores, salud o información económica.

## Propuestas para tesorería

Las capacidades siguientes deben permanecer separadas hasta decidir equivalencias:

- leer tesorería resumida;
- ver detalle sensible;
- crear gasto;
- editar gasto;
- enviar a revisión;
- aprobar/rechazar;
- contabilizar;
- crear/importar movimiento bancario;
- conciliar;
- crear reversión/ajuste;
- exportar.

Reglas de separación por decidir:

1. autoaprobación permitida, prohibida o condicionada;
2. umbral que exige segunda aprobación;
3. edición de gasto tras aprobar;
4. rol que puede contabilizar;
5. rol que puede conciliar;
6. sustituciones y acceso temporal.

## Propuesta para menores

Una persona tutora necesita:

- membership activa;
- permiso para actuar como representante;
- `MemberGuardian` activo para el menor;
- scope que incluya la acción;
- objeto dentro de la misma colla.

El permiso de tutor no debe permitir descubrir otros menores ni listar tutelas fuera del scope.

## Pendientes

- jerarquía o no jerarquía de roles;
- permisos personalizados;
- administración de roles;
- reglas de separación de funciones;
- permisos de tutor;
- acceso temporal.
- registro y alcance de permisos por objeto;
- autoaprobación y umbrales;
- permisos de contabilización y conciliación;
- scopes exactos de representación de menores.
