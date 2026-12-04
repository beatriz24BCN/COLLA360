# Diagramas

## Modelo principal

```mermaid
erDiagram
    COLLA ||--o{ MEMBERSHIP : contiene
    USER ||--o{ MEMBERSHIP : participa
    MEMBERSHIP ||--o{ MEMBERSHIP_ROLE : tiene
    ROLE ||--o{ MEMBERSHIP_ROLE : asignado
    ROLE ||--o{ ROLE_PERMISSION : contiene
    PERMISSION ||--o{ ROLE_PERMISSION : concede
    COLLA ||--o{ ROLE : define
    COLLA ||--o{ MEMBER : registra
    MEMBERSHIP ||--o{ MEMBER_GUARDIAN : representa
    MEMBER ||--o{ MEMBER_GUARDIAN : es_representado
    COLLA ||--o{ AUDIT_EVENT : recibe
    USER o|--o{ AUDIT_EVENT : actua

    COLLA {
        uuid id PK
        string slug UK
        string name
    }
    USER {
        uuid id PK
        string email UK
        string status
    }
    MEMBERSHIP {
        uuid id PK
        uuid colla_id FK
        uuid user_id FK
        string status
    }
    MEMBER {
        uuid id PK
        uuid colla_id FK
        uuid membership_id FK
        string name
    }
    MEMBER_GUARDIAN {
        uuid id PK
        uuid colla_id FK
        uuid guardian_membership_id FK
        uuid member_id FK
        string status
    }
    ROLE {
        uuid id PK
        uuid colla_id FK
        string slug
    }
    PERMISSION {
        uuid id PK
        string code UK
    }
    AUDIT_EVENT {
        uuid id PK
        uuid colla_id FK
        string action
        datetime created_at
    }
```

    El diagrama no fija una cardinalidad directa entre `Membership` y `Member`. La posible relación con la ficha propia existe como atributo propuesto `membership_id`, pero su cardinalidad y unicidad siguen pendientes en DEC-017/ADR-0003. La relación independiente `MemberGuardian` sí representa autorización para otros miembros.

## Dominio observado en frontend

```mermaid
flowchart TB
    C[Colla] --> P[Personas]
    C --> E[Agenda y eventos]
    C --> A[Actividades]
    C --> T[Tesorería]
    C --> N[Noticias]
    C --> PI[Piñas]
    C --> R[Informes]
    P --> E
    P --> A
    P --> PI
    T --> D[Documentos]
    A --> T
    E --> R
    T --> R
```

Este segundo diagrama representa áreas de producto, no relaciones SQL implementadas.

## Flujos económicos futuros sin política contable implícita

```mermaid
flowchart LR
    O[Obligación económica] --> A[Asignación de pago]
    P[Pago] --> A
    B[Movimiento bancario importado] --> C[Conciliación]
    E[Gasto] --> AP[Decisión de aprobación]
    AP -->|rechazado| EH[Historial del gasto]
    AP -->|aprobado| PO[Pendiente de regla de contabilización]
    PO -. evento a decidir .-> L[Apunte contable]
    A -. origen posible .-> PO
    C -. puede enlazar .-> L
    L --> RV[Reversión o ajuste]
```

El diagrama no afirma que aprobar contabilice, que importar contabilice ni que un pago deba equivaler a un ingreso. La transición desde una fuente económica hasta un apunte depende del modelo contable, de la conciliación y de las reglas de idempotencia que quedan pendientes en ADR-0006.

## Secuencia de autorización con RLS

```mermaid
sequenceDiagram
    participant C as Cliente
    participant A as API
    participant B as PostgreSQL
    C->>A: Identidad autenticada + colla solicitada
    A->>B: BEGIN
    A->>B: SET LOCAL app.user_id y app.tenant_id
    A->>B: Consultar membership bajo política bootstrap
    B-->>A: Membership activa o ninguna
    alt No hay membership
        A->>B: ROLLBACK
        A-->>C: 404 o 403 según política
    else Membership activa
        A->>B: Verificar permiso con contexto
        A->>B: Ejecutar repositorio tenant-scoped
        B-->>A: Solo filas autorizadas por RLS
        A->>B: COMMIT
        A-->>C: Respuesta
    end
```

La consulta inicial usa dos settings transaccionales derivadas de identidad y ruta. No autoriza todavía: la política bootstrap solo permite localizar la membership coincidente. Si no existe, no se ejecuta ninguna consulta de dominio.
