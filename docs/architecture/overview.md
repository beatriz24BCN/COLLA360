# Arquitectura general

## Estado

La arquitectura implementada actual es solo frontend. La arquitectura backend descrita aquí es **planificada** y queda pendiente de aprobación e implementación.

## Vista actual

```mermaid
flowchart LR
    U[Persona usuaria] --> N[Next.js 16]
    N --> V[Vistas React]
    V --> D[Datos demo TypeScript]
    V --> S[Estado React local]
```

No hay llamadas HTTP, base de datos ni servicios externos.

## Arquitectura objetivo

```mermaid
flowchart LR
    B[Navegador] --> W[Next.js App]
    W -->|REST /api/v1| A[FastAPI]
    A --> M[Módulos de dominio]
    M --> DB[(PostgreSQL)]
    M --> O[Almacenamiento privado]
    A --> AU[Auditoría]
    AU --> DB
```

## Principios

- modular monolith: una unidad desplegable, módulos internos;
- Next.js conserva la presentación;
- FastAPI conserva reglas, autorización y persistencia;
- PostgreSQL es la fuente de verdad;
- SQLAlchemy 2 para acceso a datos;
- Alembic para migraciones;
- Pydantic v2 para contratos y configuración;
- aislamiento tenant aplicado en backend y base de datos;
- documentos fuera de PostgreSQL cuando convenga, con metadatos tenant-scoped;
- todo secreto mediante variables de entorno o gestor externo.

## Límites de responsabilidad

### Frontend

- presentación y navegación;
- formularios;
- estados de carga/error;
- cliente API tipado;
- controles visuales según permisos recibidos;
- nunca decidir autorización real.

### Backend

- autenticación;
- selección y validación del tenant;
- autorización;
- validación de negocio;
- transacciones;
- persistencia;
- auditoría;
- entrega segura de documentos.

### PostgreSQL

- integridad relacional;
- restricciones de unicidad;
- claves compuestas;
- RLS;
- transacciones;
- respaldo/restauración.
