# Pruebas y verificación

## Verificación actual

En el cierre de frontend se ejecutan:

```text
npm run lint       OK
npm run typecheck  OK
npm run build      OK
```

No hay suite de tests en el repositorio.

## Cierre responsive

Las reglas CSS cubren 320, 375, 390, 768, 1024 y 1440 px. La comprobación final valida build, tipos, lint, render y rutas HTTP. En el entorno de CI disponible no hay Chromium, Playwright ni Puppeteer; por tanto no se declara una captura o prueba visual automatizada como ejecutada.

`/tesoreria` está registrada como ruta real del App Router. Con el servidor activo, las peticiones directas, recargas, parámetros `seccion` y respuestas RSC de navegación devuelven HTTP 200. Un puerto reenviado sin proceso Next activo puede devolver 404; en ese caso el servidor debe iniciarse antes de usar la URL.

### Escenarios manuales mínimos para release

1. abrir Tesorería desde el menú Más móvil;
2. volver a Inicio y repetirlo;
3. alternar Mi situación/Gestión de la colla;
4. cambiar secciones e idioma;
5. recargar cada experiencia;
6. revisar 320, 375, 390, 768, 1024 y 1440 px;
7. verificar que no haya scroll horizontal ni texto tapado;
8. comprobar teclado, foco y consola sin errores.

## Pruebas frontend futuras

- componentes y formularios;
- navegación responsive;
- accesibilidad;
- estados de carga/error;
- sesión expirada;
- permisos visuales;
- un flujo E2E por módulo principal.

## Pruebas backend futuras

- validación de esquemas;
- servicios y transacciones;
- migraciones desde cero;
- API;
- autorización;
- RLS;
- pruebas con dos colles;
- intentos de IDs cruzados;
- roles retirados;
- rotación y revocación;
- documentos;
- auditoría atómica;
- invariantes financieros.

## Pruebas de aislamiento mínimas

Para cada recurso:

1. usuario de la colla A puede acceder a A según permiso;
2. usuario de B no accede a A;
3. usuario miembro de A y B debe escoger el contexto correcto;
4. una referencia a un hijo de otra colla falla en DB;
5. RLS bloquea consulta directa accidental.

## Preparación de producción

Debe incluir migraciones probadas, backup/restore, dependencias vulnerables, E2E críticos y revisión de secretos.
