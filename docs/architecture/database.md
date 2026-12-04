# Base de datos planificada

## Tecnología

- PostgreSQL;
- conexión asíncrona propuesta mediante `asyncpg`;
- SQLAlchemy 2;
- Alembic.

## Convenciones propuestas

- UUID para identificadores expuestos;
- timestamps UTC;
- `Numeric` para importes;
- moneda ISO 4217, no inferida por locale;
- enum de base de datos solo cuando su migración sea aceptable;
- índices acompañando consultas frecuentes;
- borrado lógico solo cuando exista requisito;
- restricciones y claves foráneas como fuente de invariantes;
- RLS como defensa complementaria.

## Multi-tenancy

Las entidades privadas incluirán `colla_id`. Para relaciones internas se usarán, cuando corresponda, claves compuestas `(colla_id, id)`.

## Transacciones

Una unidad de trabajo cubrirá la mutación y su auditoría. Las operaciones financieras y asignaciones deberán ser atómicas.

## Pendiente

- versión exacta de PostgreSQL de producción;
- política de partición si el volumen lo exige;
- retención y archivado;
- cifrado en reposo gestionado por plataforma;
- estrategia de backup;
- objetivo RPO/RTO.

No se han creado tablas ni migraciones.
