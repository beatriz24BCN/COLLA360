# Fuentes e inventario de evidencia

## Inventario previo y documentación previa

El repositorio anterior a la creación de `docs/` ya contenía código:

- el workspace npm raíz;
- `apps/web` y su frontend completo;
- configuración Next.js, TypeScript, ESLint y PostCSS;
- `package-lock.json`;
- README raíz.

La única **documentación de producto/arquitectura** previa era el README raíz, con dos líneas sobre el nombre y la finalidad del proyecto.

No se ha modificado el README.

## Evidencia Git

Se inspeccionaron:

- rama y estado;
- remotos;
- commits de `main`;
- contenido y estadísticas de los commits;
- archivos versionados;
- ignorados relevantes.

Recuperación:

- `033fcff`: README inicial.
- `d8d68d3`: todo el frontend actual, workspace, lockfile y configuración.

No se encontraron commits separados que permitan delimitar fases 1, 1.1 o 1.2.

## Estados de Git por momento

- La auditoría inicial comenzó sobre `main` limpia, con HEAD y `origin/main` en `d8d68d3`.
- Los cambios documentales se realizan después de ese punto como trabajo local.
- Un `git status` que muestre `docs/` no contradice el estado inicial: distingue el repositorio auditado del conjunto documental aún no confirmado.
- No se han creado commits ni push durante la documentación.

## Evidencia de configuración

Se revisaron:

- `package.json` raíz;
- `package-lock.json`;
- `apps/web/package.json`;
- `next.config.ts`;
- `tsconfig.json`;
- configuración ESLint;
- configuración PostCSS;
- `.gitignore`.

## Evidencia de producto

Se revisaron:

- todas las rutas bajo `apps/web/src/app`;
- los nueve módulos funcionales;
- tipos en `types/domain.ts`;
- datasets de demo;
- shell, sidebar, navegación móvil y componentes compartidos;
- CSS global y tokens;
- formularios, filtros, drawers, tabs e interacciones;
- helper de diálogos y foco;
- estados de error/not-found.

## Búsquedas específicas

Se comprobó la ausencia de:

- `fetch` o cliente HTTP;
- llamadas a `/api`;
- autenticación y tokens;
- almacenamiento del navegador;
- variables de entorno utilizadas;
- backend Python;
- Dockerfiles/Compose versionados;
- migraciones;
- tests o CI.

## Validación ejecutada

```text
npm run lint
npm run typecheck
npm run build
```

Los tres comandos finalizaron correctamente durante la auditoría.

## Límite de la reconstrucción

Lo documentado como decisión de fase procede de artefactos verificables. No se atribuyen reuniones, tickets, fechas de sprint, aprobaciones visuales o decisiones externas que no estén representadas en el repositorio.
