# Diagnóstico de hidratación Next.js

## Síntoma observado

React puede mostrar:

```text
A tree hydrated but some attributes of the server rendered HTML didn't match
the client properties. This won't be patched up.
```

La captura de desarrollo señalaba estos atributos en `<html>`:

```text
data-yd-metadata-content-site="common"
data-yd-content-ready="true"
```

## Diagnóstico aplicado a COLLA360

El árbol raíz de la aplicación está definido en `apps/web/src/app/layout.tsx` y emite:

```html
<html lang="es">
```

No añade atributos `data-yd-*`.

Una petición directa al servidor de desarrollo confirmó:

- `<html lang="es">` en el HTML SSR;
- cero atributos `data-yd-*`;
- ningún `suppressHydrationWarning`;
- ninguna escritura del elemento raíz.

Se revisaron además los componentes cliente:

- navegación y `usePathname`;
- dashboard;
- agenda y formatos de fecha;
- tesorería;
- diálogos y menú móvil.

Resultados:

- los accesos a `document` están dentro de `useEffect`, callbacks de usuario o después de una interacción;
- los estados iniciales son deterministas;
- no hay `Math.random()` ni `Date.now()`;
- Agenda usa fechas fijas demo, UTC, locale `es-ES` y zona horaria explícita;
- no hay bifurcación por `window` o tamaño de viewport durante el render;
- navegación responsive se decide mediante CSS.

## Conclusión

Los atributos señalados no proceden del HTML ni del código de COLLA360. Son inyectados en el DOM por una extensión del navegador antes de la hidratación. React detecta correctamente que el DOM ya no coincide con el HTML servido.

No se añade `suppressHydrationWarning` al elemento raíz porque ocultaría también diferencias reales futuras. No se desactiva SSR.

## Comprobación limpia

Para validar en un navegador:

1. Abrir una ventana privada sin extensiones.
2. Crear un perfil nuevo o desactivar temporalmente extensiones.
3. Abrir una ruta directamente, por ejemplo `/` y `/agenda`.
4. Revisar la consola sin recargar mediante hot reload.
5. Si persiste otro diff, localizar primero el nodo y atributo exactos.

El entorno automatizado disponible no contiene Chromium, Firefox, Playwright ni Puppeteer, por lo que esta comprobación visual no se fabrica ni se sustituye por una prueba sintética.

## Criterio para futuras diferencias

No añadir un workaround global. Una diferencia futura debe corregirse en el componente que produce el valor no determinista:

- estado inicial estable;
- locale y zona horaria explícitos;
- acceso a navegador dentro de `useEffect` o evento;
- mismo branching en servidor y primer render cliente;
- HTML anidado válido;
- IDs y fechas deterministas.
