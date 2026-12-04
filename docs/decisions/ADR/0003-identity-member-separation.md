# ADR-0003: Separar identidad y ficha de miembro

- Estado: **Propuesto; pendiente de aprobación formal**
- Fecha: 2026-12-04

## Propuesta

Mantener separadas:

- `User`: identidad global de acceso;
- `Membership`: pertenencia del usuario a una colla;
- `Member`: ficha organizativa/castellera de la colla.

## Motivación

- una persona puede existir sin cuenta;
- un usuario puede pertenecer a varias colles;
- un tutor puede requerir acceso sin ser la ficha del menor;
- datos de disponibilidad, posición o asistencia pertenecen a la organización.

## Consecuencias

- la autorización parte de `User` + `Membership`;
- `Member` puede enlazar opcionalmente con una membership;
- deben existir reglas para cuentas que representan o acompañan a otras personas;
- no debe duplicarse PII en `User`.
- la cardinalidad `Membership`–`Member` y los grants `MemberGuardian` requieren aprobación.

## Aprobación requerida

Confirmar la separación y revisar explícitamente el modelo de autoidentidad y representación por tutores.

## Implementación

No iniciada.
