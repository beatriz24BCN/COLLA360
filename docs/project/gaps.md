# Lagunas y decisiones pendientes

## Historial

- No hay commits separados para fases 1, 1.1 y 1.2.
- No existe changelog.
- No hay tickets o actas enlazados desde Git.
- No se puede establecer una cronología interna más granular sin información externa.

## Producto

- alcance exacto de MVP y módulos prioritarios;
- permisos por módulo y acción;
- roles definitivos;
- reglas de inscripción, espera y cancelación;
- comportamiento de notificaciones;
- visibilidad de noticias;
- edición/versionado de piñas;
- definición de indicadores y periodos;
- tratamiento de datos históricos.

## Personas y privacidad

- base jurídica del tratamiento;
- consentimiento;
- relación y permisos de tutores;
- datos que ven menores y adultos;
- retención de perfiles retirados;
- control de exportación de PII.

## Tesorería

- contabilidad simple o partida doble;
- qué evento provoca contabilización;
- cuentas y saldos iniciales;
- ajustes y reversión;
- cierre de periodo;
- sobrepagos y pagos sin asignar;
- moneda y conversiones;
- impuestos;
- conciliación;
- separación de funciones para aprobación.

## Documentos

- proveedor;
- tamaño y tipos;
- escaneo;
- retención;
- versionado;
- exportación;
- borrado.

## Seguridad

- proveedor de identidad;
- MFA;
- longitudes y formato de contraseña;
- recuperación de cuenta;
- duraciones de tokens;
- gestión y rotación de claves;
- rate limiting;
- política de sesiones.

## Operaciones

- proveedor cloud;
- entorno de staging;
- CI/CD;
- backups;
- RPO/RTO;
- observabilidad;
- retención de logs;
- respuesta a incidentes;
- estrategia de despliegue y rollback.

## Efecto sobre el desarrollo

No deben implementarse migraciones, autenticación, tesorería o documentos reales hasta resolver las decisiones que afecten directamente a su modelo. La ausencia de una decisión no autoriza una implementación por defecto.
