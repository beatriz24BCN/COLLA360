# Variables de entorno

## Estado actual

El frontend no consume variables de entorno.

`.gitignore` excluye:

- `.env`;
- `.env.local`;
- `.env.*.local`.

No existe `.env.example`.

## Variables futuras previstas

Solo como diseño:

| Variable | Uso |
|---|---|
| `DATABASE_URL` | conexión PostgreSQL |
| `API_ENVIRONMENT` | entorno de FastAPI |
| `JWT_SECRET` o referencias de claves | firmado de tokens |
| `JWT_ISSUER` / `JWT_AUDIENCE` | validación |
| `ACCESS_TOKEN_TTL` | expiración access token |
| `REFRESH_TOKEN_TTL` | expiración refresh token |
| `CORS_ORIGINS` | orígenes permitidos |
| `DOCUMENT_STORAGE_*` | proveedor privado |
| `PUBLIC_API_URL` | URL usada por frontend |

Los nombres y valores concretos no están aprobados.

## Reglas

- crear `.env.example` sin secretos;
- no versionar credenciales;
- separar entornos;
- no exponer secretos en variables `NEXT_PUBLIC_*`;
- rotar claves;
- no registrar valores completos;
- usar gestor del proveedor si está disponible.
