# Backend planificado

## Stack objetivo

- Python;
- FastAPI;
- Pydantic v2;
- SQLAlchemy 2;
- PostgreSQL;
- Alembic;
- pruebas con pytest y cliente HTTP;
- Docker Compose para desarrollo.

## Estructura propuesta

```text
apps/api/
├── app/
│   ├── main.py
│   ├── api/
│   │   ├── dependencies.py
│   │   └── v1/
│   ├── core/
│   ├── db/
│   └── modules/
│       ├── tenancy/
│       ├── identity/
│       ├── authorization/
│       ├── audit/
│       ├── members/
│       ├── agenda/
│       ├── treasury/
│       └── ...
├── migrations/
├── tests/
├── alembic.ini
└── pyproject.toml
```

## Estructura de módulo

Un módulo puede contener:

- `models.py`;
- `schemas.py`;
- `repository.py`;
- `service.py`;
- `router.py`;
- tests.

No se exige una capa si no aporta claridad. Un CRUD trivial no necesita múltiples abstracciones vacías.

## Dependencias entre capas

```mermaid
flowchart TD
    R[Router] --> D[Dependencies]
    R --> S[Service]
    S --> P[Repository]
    P --> SA[SQLAlchemy]
    SA --> PG[(PostgreSQL)]
    S --> A[Audit]
```

Los routers traducen HTTP. Los servicios aplican reglas. Los repositorios tenant-scoped construyen consultas. Los modelos no conocen Next.js.

## Estado

Esta estructura no existe en el repositorio actual.
