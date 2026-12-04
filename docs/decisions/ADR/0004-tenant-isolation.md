# ADR-0004: Aislamiento multi-tenant en varias capas

- Estado: **Propuesto**
- Fecha: 2026-12-04

## Decisión propuesta

Aplicar defensa en profundidad:

1. autorización de membership;
2. repositorios filtrados por `colla_id`;
3. claves foráneas compuestas;
4. PostgreSQL RLS;
5. tests entre colles.

## Motivo

Un filtro de frontend o una sola consulta filtrada no protegen ante bugs, llamadas directas o errores de endpoint.

## Consecuencias

- cada módulo debe recibir contexto de tenant;
- más tests de autorización;
- complejidad controlada de sesiones PostgreSQL;
- acceso administrativo global separado y auditado.

## No decidido

- mecanismo exacto de contexto RLS;
- roles administrativos de soporte;
- colla activa persistida en sesión frente a selección por ruta;
- manejo de exportaciones globales.

## Implementación

No iniciada.
