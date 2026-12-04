# API REST planificada

## Versionado

La API objetivo se expondrá bajo:

```text
/api/v1
```

No existe API actual.

## Recursos esperados

```text
GET  /api/v1/me
GET  /api/v1/collas/{colla_id}/members
GET  /api/v1/collas/{colla_id}/events
GET  /api/v1/collas/{colla_id}/expenses
POST /api/v1/collas/{colla_id}/expenses
```

Son ejemplos de contrato, no endpoints implementados.

## Contratos

- entrada/salida Pydantic;
- errores estructurados y estables;
- paginación explícita;
- filtros y ordenación documentados;
- UUID en rutas;
- idempotencia en operaciones sensibles donde sea necesaria;
- correlación mediante `request_id`.

## Semántica de autorización

| Caso | Respuesta prevista |
|---|---|
| No autenticado o token inválido | `401` |
| Membership presente, permiso ausente | `403` |
| Recurso de otra colla o inexistente | `404` para no revelar existencia |
| Entrada inválida | `422` o código de dominio documentado |

## Concurrencia

Endpoints de aprobación, movimientos, asignaciones y versiones deberán definir ETag, versión o bloqueo apropiado. El mecanismo exacto sigue pendiente.
