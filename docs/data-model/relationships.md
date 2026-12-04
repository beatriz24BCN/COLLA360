# Relaciones y restricciones

## Identidad y membresía

- un `User` puede tener varias `Membership`;
- una `Membership` pertenece a un `User` y una `Colla`;
- un par `(user_id, colla_id)` es único;
- una `Membership` puede tener varios roles;
- un `Member` puede no enlazar con `Membership`;
- un `Member` enlazado no debe poder apuntar a una membership de otra colla.
- el vínculo directo `Member.membership_id` representa, como máximo, que esa membership corresponde a la ficha de sí mismo; no autoriza representar a otras personas.

## Tutores y representación

La entidad propuesta `MemberGuardian` permite una relación many-to-many controlada:

```text
Membership tutor ──< MemberGuardian >── Member representado
```

- un tutor puede representar varios miembros;
- un miembro puede tener varios tutores o representantes si las reglas lo permiten;
- ambas relaciones pertenecen a la misma colla;
- cada grant tiene estado, vigencia, alcance, otorgante y revocación;
- un rol global de “tutor” por sí solo no autoriza leer o actuar sobre cualquier menor;
- toda acción usa como contexto: usuario → membership activa → `MemberGuardian` activo → menor específico → permiso/scope;
- el nombre de tutor visible en una ficha no concede autorización.

Ejemplos de scopes a validar funcionalmente: leer datos básicos, recibir avisos, confirmar asistencia y ver información económica personal. Ninguno está aprobado todavía.

## Tenant

Todas las entidades tenant-owned tendrán `colla_id NOT NULL`, salvo las globales `User` y `Permission`.

Para relaciones tenant-internas se propone:

```text
UNIQUE (colla_id, id)

FOREIGN KEY (colla_id, parent_id)
REFERENCES parent(colla_id, id)
```

Así PostgreSQL impide una referencia cruzada entre organizaciones incluso si un ID UUID estuviera mal elegido.

## Roles

- un `Role` pertenece a una colla;
- `MembershipRole.colla_id` debe corresponder con membership y rol;
- un permiso global se asigna a roles de cada colla;
- una asignación no debe duplicarse.

## FKs compuestas indicativas

```mermaid
erDiagram
    COLLA {
        uuid id PK
    }
    MEMBERSHIP {
        uuid id PK
        uuid colla_id FK
        uuid user_id FK
    }
    ROLE {
        uuid id PK
        uuid colla_id FK
    }
    MEMBERSHIP_ROLE {
        uuid membership_id FK
        uuid role_id FK
        uuid colla_id FK
    }
    MEMBER {
        uuid id PK
        uuid colla_id FK
    }
    MEMBER_GUARDIAN {
        uuid id PK
        uuid colla_id FK
        uuid guardian_membership_id FK
        uuid member_id FK
    }
    COLLA ||--o{ MEMBERSHIP : contiene
    COLLA ||--o{ ROLE : define
    MEMBERSHIP ||--o{ MEMBERSHIP_ROLE : recibe
    ROLE ||--o{ MEMBERSHIP_ROLE : asigna
    MEMBERSHIP ||--o{ MEMBER_GUARDIAN : representa
    MEMBER ||--o{ MEMBER_GUARDIAN : protegido_por
```

## Restricciones de negocio previstas

- no se elimina un membership con eventos auditables sin decisión de retención;
- no se puede usar una membership retirada para autorizar;
- no se puede crear un rol sin colla;
- no se puede asignar un rol de otra colla;
- no se debe sobrescribir un evento de auditoría;
- no se puede crear `MemberGuardian` entre objetos de distinta colla;
- no se aceptan dos grants activos duplicados para la misma pareja;
- una relación revocada o vencida no autoriza;
- los IDs externos recibidos se validan contra el tenant.

## Borrado

La estrategia CASCADE, RESTRICT o borrado lógico se decidirá por tipo de relación. No se aplicará CASCADE indiscriminado a datos históricos o financieros.
