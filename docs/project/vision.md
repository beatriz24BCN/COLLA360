# Visión y alcance

## Visión

COLLA360 se presenta en el repositorio como una “plataforma digital integral para la gestión, comunicación y modernización del mundo casteller”.

La interfaz construida explora una herramienta SaaS para que una colla gestione desde un único espacio:

- su agenda y asistencias;
- sus personas y miembros;
- su tesorería;
- sus actividades;
- sus noticias;
- la organización de piñas;
- sus informes;
- su configuración.

## Alcance implementado

**Implementado como demostración:**

- monorepositorio npm;
- aplicación Next.js en `apps/web`;
- navegación y shell responsive;
- nueve áreas de producto;
- datos ficticios;
- tipado TypeScript del dominio visual;
- formularios e interacciones locales;
- identidad visual y componentes reutilizables.
- Tesorería demo con vista personal y mesa de trabajo;
- cuotas, pagos, gastos, movimientos, conciliación e informes locales;
- navegación responsive y localización catalán/castellano;
- persistencia exclusiva de la preferencia de idioma.

## Fuera del alcance actual

No están implementados:

- backend ni API;
- base de datos;
- autenticación o autorización;
- persistencia;
- multi-tenancy ejecutable;
- almacenamiento de documentos;
- operaciones económicas reales;
- integraciones externas;
- tests automatizados;
- contenedores versionados;
- despliegue descrito en el repositorio.

## Principio del producto

El diseño actual muestra una plataforma operativa, pero todos los datos y cambios tienen carácter demostrativo. La UI lo indica mediante badges, avisos y mensajes de “no guardado” o “demo”.

La fase frontend se considera completada. El desarrollo backend debe respetar las decisiones pendientes de `docs/project/gaps.md` y no interpretar los datos ni transiciones demo como permisos o reglas contables aprobadas.
