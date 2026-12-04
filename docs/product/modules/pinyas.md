# Piñas

## Estado

**Demostración implementada.**

## Objetivo

Preparar estructuras visuales de piñas y asignar personas. La demo explora interacción, no valida una organización técnica castellera.

## Información gestionada

- selección entre tres estructuras;
- mapa visual de posiciones;
- selección de posición;
- asignación o desasignación local;
- contador de posiciones ocupadas;
- detalle de estructura y función.

## Acciones disponibles

- elegir estructura;
- seleccionar posición;
- asignar o desasignar persona localmente;
- cancelar/guardar asignación demo.

## Estados

Visuales:

- posición ocupada;
- libre;
- seleccionada.

Una futura estructura puede necesitar estados borrador, preparada, publicada, archivada; deben aprobarse.

## Reglas técnicas propuestas

No confirmadas:

- función compatible con posición;
- persona no duplicada dentro de una estructura;
- edad o autorización requerida;
- restricciones específicas para menores;
- disponibilidad de la persona;
- número mínimo/máximo por posición;
- pinya enlazada a ensayo/actuación;
- bloqueo o versionado ante edición concurrente.

La demo permite asignaciones sin validar estas reglas.

## Versionado propuesto

Un modelo posible separa:

- estructura reutilizable;
- versión concreta;
- posiciones;
- asignaciones;
- estado de publicación;
- autor y revisión.

Debe decidirse si una actuación usa una snapshot inmutable, una copia editable o una referencia viva.

## Relaciones

- piña/versión ↔ colla;
- posición ↔ función;
- asignación ↔ Member;
- versión ↔ evento o actuación;
- documentos/plan técnico ↔ versión, si se aprueba.

## Permisos propuestos

- ver estructuras;
- editar borrador;
- asignar posiciones;
- validar técnicamente;
- publicar;
- versionar/restaurar;
- consultar historial.

## Comportamiento actual y limitaciones

## Limitaciones

- posiciones codificadas por estructura;
- asignaciones guardadas en estado React;
- identificadores repetidos conceptualmente entre estructuras;
- no hay versiones persistidas;
- no hay validación técnica castellera;
- no hay conflicto entre asignaciones simultáneas;
- no se valida el mismo miembro en varias posiciones;
- no hay historial ni plantillas personalizadas.

## Comportamiento futuro pendiente

Se recomienda modelar una estructura base, una versión editable y sus asignaciones. La concurrencia, los permisos de edición y el versionado requieren decisiones antes de implementar.
