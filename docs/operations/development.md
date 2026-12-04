# Instalación y desarrollo

## Estado actual

Solo puede ejecutarse el frontend.

## Requisitos verificados en entorno de auditoría

- Node.js 24.22.2;
- npm 11.19.1;
- Docker 29.9.2 disponible;
- Docker Compose 5.6.1 disponible.

Estas versiones del entorno no constituyen requisitos mínimos aprobados.

## Instalación

```sh
npm install
```

## Desarrollo

```sh
npm run dev
```

## Comandos

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

Los scripts del root delegan al workspace `@colla360/web`.

## Estado futuro

Cuando se apruebe la fundación backend se documentarán:

- instalación Python;
- entorno virtual o gestor elegido;
- arranque de FastAPI;
- PostgreSQL;
- migraciones;
- `docker compose up`;
- seeds de desarrollo.

No existe todavía esa infraestructura.
