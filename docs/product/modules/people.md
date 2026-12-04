# Personas

## Estado

**Demostración implementada.**

## Objetivo

Mantener fichas organizativas de personas castelleras, su disponibilidad, participación y relaciones, distinguiendo identidad de acceso de ficha de miembro.

## Información gestionada

- listado de perfiles;
- búsqueda por nombre, rol o posición;
- filtro por grupo;
- resumen de activos y asistencia;
- drawer de perfil;
- contacto, disponibilidad y asistencia reciente;
- aviso específico para perfiles de menores;
- tutor vinculado mostrado para un perfil de demo.

## Acciones disponibles

- buscar;
- filtrar;
- abrir perfil;
- cerrar drawer.

No existen alta, edición, invitación, baja ni gestión de acceso.

## Estados

La UI usa:

- `active`;
- `inactive`;
- perfil menor.

No modela invitado, suspendido, retirado o pendiente de validación. Estos estados de membership deberán definirse de forma separada.

## Reglas de negocio propuestas

- una ficha puede existir sin cuenta;
- el usuario de acceso y la ficha son entidades separadas;
- un tutor puede representar varios menores mediante grants específicos;
- un grant necesita vigencia, alcance, estado y revocación;
- contactos y fecha de nacimiento son sensibles;
- el indicador de menor no autoriza ni protege por sí mismo;
- cambios de estado y acceso a PII se auditan.

Los detalles de consentimiento, base jurídica, tutela y scopes no están confirmados.

## Información visual actual

Cada perfil contiene:

- nombre e iniciales;
- rol y posición;
- grupo;
- estado;
- indicador de menor;
- correo y teléfono;
- asistencia;
- disponibilidad;
- tutor opcional;
- año de incorporación.

## Relaciones

- `Member` pertenece a una colla;
- puede enlazar opcionalmente con la membership propia;
- puede tener varios `MemberGuardian`;
- se relaciona en el futuro con agenda, asistencia, actividades, cuotas y piñas;
- el texto de tutor actual no es una relación.

## Permisos propuestos

- ver directorio básico;
- leer contacto;
- leer datos sensibles/menores;
- crear/editar perfil;
- gestionar membership;
- conceder/revocar representación;
- consultar PII en exportaciones.

Las capacidades concretas requieren aprobación.

## Comportamiento actual y limitaciones

- no existe gestión CRUD;
- no hay control de acceso;
- los datos personales son ficticios;
- tutor y menor no tienen relaciones persistentes;
- no existe consentimiento, visibilidad o protección legal configurados;
- toda persona demo ve sus datos completos;
- no hay registro de acceso a PII.

## Comportamiento futuro pendiente

La ficha `Member` se mantendrá separada de `User`: una persona castellera puede existir sin cuenta de acceso. La autorización de lectura de datos sensibles y la relación tutor-menor deberán diseñarse antes de persistir datos reales.
