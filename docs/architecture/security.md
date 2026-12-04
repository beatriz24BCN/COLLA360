# Seguridad

## Estado

No hay autenticación, sesión, autorización ni backend implementados. Esta página es un diseño futuro.

## Controles planificados

### Sesiones y autenticación

- access token de vida corta;
- refresh token rotatorio;
- hash del refresh token;
- familias/sesiones revocables;
- invalidación tras logout;
- detección de reutilización;
- cookie `HttpOnly`, `Secure` y `SameSite` si se usa sesión basada en cookie;
- protección CSRF para refresh/logout cuando aplique.

Decisiones pendientes:

- identidad local frente a proveedor externo;
- algoritmo, claves y rotación;
- duraciones exactas;
- recuperación/verificación de cuenta;
- número de dispositivos y sesiones concurrentes;
- MFA.

Una propuesta de sesión no autoriza por sí sola. Cada petición de negocio vuelve a verificar usuario, membership activa, colla y permisos relevantes.

### Cookies y CSRF

Si la sesión web usa cookie:

- refresh token en cookie `HttpOnly` y `Secure`;
- `SameSite=Lax` o `Strict` conforme al flujo aprobado;
- no exponer tokens a JavaScript;
- access token preferentemente de corta vida y uso limitado;
- CORS sin comodines con credenciales;
- token CSRF o comprobación de origen para refresh/logout y mutaciones autenticadas;
- cookies por entorno, con ruta y dominio restringidos;
- rotación y revocación segura ante reutilización.

Si se elige otro transporte, deberá documentarse un riesgo y análisis equivalente antes de implementar.

### Autorización

- membership activa;
- colla de la ruta igual a la colla autorizada;
- permiso efectivo por roles;
- autorización por objeto en endpoints sensibles;
- para tutores, comprobar el objeto `MemberGuardian` activo y su alcance;
- UI solo como ayuda visual.

### Aislamiento

- `colla_id` obligatorio;
- consultas con tenant;
- claves foráneas compuestas;
- RLS;
- tests cruzando dos colles.

### PostgreSQL RLS

La conexión establecerá contexto `SET LOCAL` dentro de cada transacción. Las políticas impedirán que el rol de aplicación lea o escriba filas fuera del contexto. El error, timeout y rollback limpian el contexto antes de devolver conexiones al pool.

RLS complementa, no sustituye, la autorización.

### Datos personales y menores

La ficha visual actual muestra menores, contactos y tutores. Antes de persistir:

- definir permisos por dato sensible;
- minimizar campos;
- definir relación tutor-menor;
- registrar accesos sensibles;
- evitar inclusión en analíticas generales;
- definir base jurídica y retención;
- no asumir que “miembro” equivale a usuario.
- un texto “tutor” no concede acceso;
- representación limitada al objeto y scope aprobados;
- acceso a ficha, contacto, asistencia o economía de un menor puede requerir permisos diferentes;
- revocación inmediata de acceso futuro y conservación del historial autorizado;
- registrar intentos denegados y accesos sensibles según política.

### Seguridad económica

La autenticación general no basta:

- crear, editar, aprobar, contabilizar y conciliar son permisos distintos;
- prohibición o control explícito de autoaprobación;
- re-aprobación o nueva versión tras cambios materiales, pendiente de aprobación;
- umbrales y dobles aprobaciones, pendientes;
- enlaces idempotentes desde gastos/pagos/importaciones a apuntes;
- no devolver información bancaria o fiscal sin permiso;
- errores de aprobación y conciliación auditables.

### Secretos

- solo variables de entorno o gestor;
- no versionar `.env` reales;
- crear `.env.example` sin secretos;
- rotación de credenciales;
- secretos separados por entorno;
- logs sin tokens, contraseñas o documentos.

### Transporte y cabeceras

Pendientes de configuración de producción:

- TLS;
- CORS estricto;
- cookies seguras;
- CSP y cabeceras;
- rate limiting;
- protección contra abuso;
- límites de carga.

## MFA

MFA está **pendiente de decisión**. Debe priorizarse para tesorería, administración y aprobaciones sensibles.
