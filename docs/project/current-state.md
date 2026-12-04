# Estado actual del repositorio

## Tres dimensiones del estado

Estas dimensiones no deben confundirse:

1. **Documentación previa a esta fase:** solo `README.md`, con nombre y descripción breve.
2. **Código previo a esta fase:** el monorepositorio y la aplicación completa `apps/web` ya estaban versionados.
3. **Estado actual de Git durante esta fase:** los documentos de `docs/` existen como trabajo local no añadido ni confirmado hasta que se decida aprobarlos.

No había arquitectura, ADR, especificación funcional, modelo de datos ni guía operativa.

## Git

En la auditoría inicial:

- rama activa: `main`;
- HEAD y `origin/main`: `d8d68d3`;
- working tree limpio antes de crear/modificar documentación;
- remoto: `beatriz24BCN/COLLA360`;
- sin commits ni push durante la documentación.

## Aplicaciones

```text
COLLA360/
├── apps/
│   └── web/
├── package.json
├── package-lock.json
└── README.md
```

La única aplicación versionada antes de esta fase documental es `@colla360/web`.

Tras la documentación, `git status` muestra únicamente cambios dentro de `docs/`. Esos archivos pueden estar sin seguimiento o aparecer como modificados según el momento de la revisión; no forman parte de un commit hasta una aprobación posterior.

## Dependencias verificadas

| Área | Tecnología |
|---|---|
| Framework | Next.js 16 |
| UI | React 19 |
| Lenguaje | TypeScript 5.9, modo estricto |
| Estilos | Tailwind CSS 4 mediante PostCSS y CSS global |
| Lint | ESLint 9 y configuración Next |
| Gestor | npm workspaces |

## Verificación ejecutada

En la auditoría se ejecutaron con éxito:

```sh
npm run lint
npm run typecheck
npm run build
```

El build prerenderiza las páginas actuales. No existen tests funcionales automatizados.

## Ausencias

- backend;
- Python o `pyproject.toml`;
- PostgreSQL;
- SQLAlchemy y Alembic;
- Dockerfile o Compose;
- `.env.example`;
- CI;
- pruebas;
- OpenAPI;
- migraciones;
- autenticación;
- almacenamiento de archivos.
