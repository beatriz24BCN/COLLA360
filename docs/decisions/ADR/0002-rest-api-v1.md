# ADR-0002: API REST versionada

- Estado: **Propuesto; pendiente de aprobación formal**
- Fecha: 2026-12-04

## Propuesta

Separar frontend y backend mediante una API REST bajo `/api/v1`.

## Consecuencias

- contratos versionados;
- Frontend y backend pueden desplegarse independientemente;
- debe existir cliente API y manejo consistente de errores;
- OpenAPI se genera desde FastAPI;
- los cambios incompatibles requieren nueva versión o estrategia aprobada.

## No decidido

- gateway/proxy;
- dominio único o subdominio;
- compatibilidad entre versiones;
- política de deprecación.

## Aprobación requerida

Confirmar el prefijo, la política de versionado, el formato de errores y la estrategia de deprecación.

## Implementación

No iniciada.
