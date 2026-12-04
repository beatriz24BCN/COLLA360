# Multi-tenancy

## Modelo

Una `Colla` es el límite organizativo. Los datos privados pertenecen a exactamente una colla.

```mermaid
flowchart LR
    U[User] -->|N:M| M[Membership]
    M --> C[Colla]
    M --> MR[MembershipRole]
    MR --> R[Role]
    R --> RP[RolePermission]
    RP --> P[Permission]
```

## Flujo de autorización propuesto

```mermaid
sequenceDiagram
    participant Client as Cliente
    participant API as FastAPI
    participant DB as PostgreSQL
    Client->>API: Solicitud autenticada con colla_id
    API->>DB: BEGIN
    API->>DB: SET LOCAL app.user_id y app.tenant_id
    API->>DB: Verificar membership activa bajo contexto
    alt Sin membership activa
        DB-->>API: Ninguna
        API->>DB: ROLLBACK
        API-->>Client: Denegar
    else Membership activa
        DB-->>API: Membership
        API->>DB: SET LOCAL tenant context
        API->>DB: Verificar permiso y consultar con RLS
        DB-->>API: Filas de la colla
        API->>DB: COMMIT
        API-->>Client: Respuesta
    end
```

## Invariantes

1. `colla_id` es obligatorio en recursos tenant-scoped.
2. El cliente puede elegir una colla, pero el backend verifica membership.
3. Toda consulta por ID incluye el tenant.
4. Las relaciones internas no pueden cruzar colles.
5. Roles y memberships son específicos de colla.
6. Los documentos se segmentan también por colla.
7. Los eventos de auditoría registran la colla.

## Defensas

1. autorización en servicio/API;
2. repositorios tenant-scoped;
3. claves compuestas;
4. RLS;
5. tests negativos;
6. revisión de consultas.

Filtrar solo en frontend no es una protección válida.

## Mecanismo RLS ejecutable propuesto

El contexto se establecerá exclusivamente con una instrucción transaccional, por ejemplo una custom setting PostgreSQL mediante `SET LOCAL`. Esto evita reutilizar un contexto entre solicitudes.

### Ciclo de una petición

1. Abrir una transacción de base de datos.
2. Validar identidad y la sintaxis UUID de la colla solicitada.
3. Establecer, como datos transaccionales no confiables todavía para autorizar:
   - `SET LOCAL app.user_id = ...`;
   - `SET LOCAL app.tenant_id = ...`.
4. Consultar únicamente el membership del usuario autenticado para esa colla. La política RLS bootstrap permite leer memberships cuando `colla_id` y `user_id` coinciden con ambas settings.
5. Si no hay membership activa, hacer rollback y denegar: **fail-closed**.
6. Ejecutar autorización y repositorios bajo ese contexto.
7. Finalizar con commit o rollback.
8. Nunca reutilizar esa conexión asumiendo un contexto vigente.

PostgreSQL revierte automáticamente las custom settings creadas con `SET LOCAL` al finalizar la transacción. Además, cualquier excepción debe cerrar o hacer rollback de la transacción antes de devolver la conexión al pool.

### Seguridad con pools

- está prohibido usar `SET SESSION` para el tenant;
- la aplicación no consulta negocio antes de establecer el contexto salvo el bootstrap limitado de membership;
- no se permiten conexiones compartidas dentro de una petición con diferentes transacciones;
- los callbacks/checks de préstamo del pool no deben asumir el tenant;
- una migración, job o soporte administrativo usa un contexto explícito independiente y auditado;
- los tests deben detectar contexto residual reutilizando una misma conexión.

### Protección frente a consultas sin tenant

Las políticas RLS estarán activadas para tablas tenant-owned y deberán comprobar igualdad estricta:

```text
columna colla_id = current_setting('app.tenant_id', true)::uuid
```

Cuando la setting no existe o es inválida, la política no debe devolver filas. Los repositorios tampoco permitirán identificadores de negocio sin contexto de tenant. Las tablas bootstrap de autenticación no exponen datos tenant-owned.

### Privilegios del rol de aplicación

- sin rol `SUPERUSER`;
- sin `BYPASSRLS`;
- sin `DISABLE ROW LEVEL SECURITY`;
- permisos limitados a tablas/secuencias necesarias;
- INSERT/UPDATE/DELETE solo cuando el módulo lo requiera;
- sin propiedad de tablas de aplicación si la plataforma permite separarlo;
- migraciones ejecutadas por un rol distinto;
- tablas de auditoría sin UPDATE/DELETE ordinario.

### Identificación inicial de memberships

Establecer `app.tenant_id` no concede acceso: solo acota la búsqueda bootstrap. El paso bootstrap tiene acceso mínimo a:

- usuario autenticado;
- memberships del usuario;
- colla activa solicitada;
- estado de la colla/membership necesario para decidir acceso.

No expone miembros, documentos, agenda, noticias ni datos económicos de la colla. Si hay varias memberships, el cliente puede solicitar una, pero el servidor valida siempre la combinación.

Un administrador de soporte global, si se aprueba, requiere un flujo separado, elevación temporal, motivo y auditoría; nunca debe desactivar RLS desde la ruta normal.
