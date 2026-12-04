# ADR-0005: Autenticación con JWT y refresh tokens

- Estado: **Propuesto; no implementar en la fase documental**
- Fecha: 2026-12-04

## Decisión propuesta

Usar access tokens de vida corta y refresh tokens opacos o JWT rotatorios, con sesiones revocables.

## Controles requeridos

- hash del refresh token;
- rotación en cada uso;
- invalidación de familia ante reutilización;
- logout y revocación por usuario/sesión;
- cookie `HttpOnly`, `Secure`, `SameSite` para web si se aprueba;
- CSRF cuando aplique;
- rate limit y auditoría.

## Afirmaciones no resueltas

- proveedor de identidad;
- algoritmo y gestión de claves;
- recuperación de contraseña;
- verificación de email;
- MFA;
- duración exacta;
- soporte de múltiples dispositivos.

## Implementación

No iniciada.
