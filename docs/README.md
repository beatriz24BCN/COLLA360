# Documentación de COLLA360

Esta documentación describe el estado real del repositorio, el producto construido como demostración, y la arquitectura prevista para las siguientes fases.

## Cómo leer esta documentación

Los estados usados son:

| Estado | Significado |
|---|---|
| **Implementado** | Verificable en el repositorio actual |
| **Demostración** | Implementado solo en la interfaz, con datos ficticios o estado local |
| **Planificado** | Dirección técnica solicitada, todavía no construida |
| **Pendiente de decisión** | Requiere una decisión explícita antes de implementarse |

## Índice general

### Fases UX/UI

- [Propuesta UX/UI Fase 1.4](UX/UI_PHASE_1_4_PROPOSAL.md)
- [Implementación UX/UI Fase 1.4](UX/UI_PHASE_1_4_IMPLEMENTATION.md)

### Proyecto

- [Visión y alcance](project/vision.md)
- [Historial y reconstrucción de fases](project/history.md)
- [Estado actual del repositorio](project/current-state.md)
- [Fuentes e inventario de evidencia](project/evidence.md)
- [Lagunas y decisiones pendientes](project/gaps.md)
- [Roadmap](project/roadmap.md)
- [Glosario](project/glossary.md)

### Producto

- [Panorama funcional](product/overview.md)
- Módulos:
  - [Dashboard](product/modules/dashboard.md)
  - [Tesorería](product/modules/treasury.md)
  - [Personas](product/modules/people.md)
  - [Agenda](product/modules/agenda.md)
  - [Actividades](product/modules/activities.md)
  - [Noticias](product/modules/news.md)
  - [Piñas](product/modules/pinyas.md)
  - [Informes](product/modules/reports.md)
  - [Configuración](product/modules/settings.md)

### Arquitectura

- [Arquitectura general](architecture/overview.md)
- [Frontend](architecture/frontend.md)
- [Backend planificado](architecture/backend.md)
- [Base de datos planificada](architecture/database.md)
- [API REST planificada](architecture/api.md)
- [Multi-tenancy](architecture/multi-tenancy.md)
- [Seguridad](architecture/security.md)
- [Roles y permisos](architecture/permissions.md)
- [Auditoría](architecture/audit.md)
- [Documentos privados](architecture/documents.md)

### Modelo de datos

- [Entidades](data-model/entities.md)
- [Relaciones y restricciones](data-model/relationships.md)
- [Diagramas](data-model/diagrams.md)

### Decisiones

- [Registro de decisiones](decisions/ADR/README.md)
- [ADR-0001: modular monolith](decisions/ADR/0001-modular-monolith.md)
- [ADR-0002: API REST versionada](decisions/ADR/0002-rest-api-v1.md)
- [ADR-0003: identidad y ficha de miembro](decisions/ADR/0003-identity-member-separation.md)
- [ADR-0004: aislamiento de datos](decisions/ADR/0004-tenant-isolation.md)
- [ADR-0005: autenticación propuesta](decisions/ADR/0005-authentication.md)
- [ADR-0006: reglas contables pendientes](decisions/ADR/0006-accounting-model.md)

### Operaciones

- [Instalación y desarrollo](operations/development.md)
- [Variables de entorno](operations/environment.md)
- [Pruebas y verificación](operations/testing.md)
- [Despliegue](operations/deployment.md)
- [Diagnóstico de hidratación Next.js](operations/hydration.md)

## Alcance de esta documentación

El repositorio actual contiene una demo de frontend. No contiene backend, persistencia, autenticación, migraciones ni infraestructura Docker versionada. Las secciones futuras describen una propuesta técnica; no deben interpretarse como capacidades ya desplegadas.
