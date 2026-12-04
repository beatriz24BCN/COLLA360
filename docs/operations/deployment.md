# Despliegue

## Estado actual

No hay archivos Docker, Compose, infraestructura como código, workflows ni configuración de despliegue versionada.

Docker y Compose estaban instalados en el entorno de auditoría, pero el repositorio no los utiliza.

## Objetivo futuro

- build reproducible del frontend;
- contenedor de FastAPI;
- PostgreSQL administrado o Compose solo para desarrollo;
- migraciones como paso controlado;
- health/readiness;
- logs estructurados;
- secretos externos;
- rollback;
- backup y recuperación.

## Decisiones pendientes

- proveedor cloud;
- base de datos administrada;
- almacenamiento privado;
- estrategia de dominios;
- CDN;
- despliegue separado o conjunto;
- canary/blue-green;
- frecuencia de backup;
- RPO/RTO;
- gestión TLS;
- observabilidad;
- procedimiento ante incidentes.

## Criterio de producción

No se considerará una fase productiva por tener contenedores: debe existir además autenticación, autorización, migraciones seguras, restauración probada, monitoreo y checklist de seguridad.
