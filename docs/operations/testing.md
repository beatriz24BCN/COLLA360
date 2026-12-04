# Pruebas y verificación

## Verificación actual

Durante la auditoría se ejecutaron:

```text
npm run lint       OK
npm run typecheck  OK
npm run build      OK
```

No hay suite de tests en el repositorio.

## Pruebas frontend futuras

- componentes y formularios;
- navegación responsive;
- accesibilidad;
- estados de carga/error;
- sesión expirada;
- permisos visuales;
- un flujo E2E por módulo principal.

## Pruebas backend futuras

- validación de esquemas;
- servicios y transacciones;
- migraciones desde cero;
- API;
- autorización;
- RLS;
- pruebas con dos colles;
- intentos de IDs cruzados;
- roles retirados;
- rotación y revocación;
- documentos;
- auditoría atómica;
- invariantes financieros.

## Pruebas de aislamiento mínimas

Para cada recurso:

1. usuario de la colla A puede acceder a A según permiso;
2. usuario de B no accede a A;
3. usuario miembro de A y B debe escoger el contexto correcto;
4. una referencia a un hijo de otra colla falla en DB;
5. RLS bloquea consulta directa accidental.

## Preparación de producción

Debe incluir migraciones probadas, backup/restore, dependencias vulnerables, E2E críticos y revisión de secretos.
