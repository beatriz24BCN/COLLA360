# Registro de decisiones

## Estados

| Estado | Significado |
|---|---|
| Confirmado | Verificado y con evidencia o aprobación registrada |
| Propuesto | Dirección recomendada que requiere revisión |
| Pendiente | No hay decisión suficiente |
| Sustituido | Decisión reemplazada por un ADR posterior |

## Índice

| ADR | Tema | Estado actual |
|---|---|---|
| [0001](0001-modular-monolith.md) | Arquitectura modular monolith | Propuesto; pendiente de aprobación |
| [0002](0002-rest-api-v1.md) | API REST `/api/v1` | Propuesto; pendiente de aprobación |
| [0003](0003-identity-member-separation.md) | Separar User y Member | Propuesto; pendiente de aprobación |
| [0004](0004-tenant-isolation.md) | Aislamiento multi-tenant en capas | Propuesto |
| [0005](0005-authentication.md) | JWT y refresh tokens | Propuesto; no implementar aún |
| [0006](0006-accounting-model.md) | Modelo contable | Pendiente |

## Inventario único de decisiones

Mientras no se cree un ADR específico, este registro es la fuente de verdad del estado. “Pendiente” significa que no se ha tomado una decisión en nombre del proyecto.

| ID | Tema | Estado | Alternativas documentadas | Consecuencias principales | Documentos afectados | Fase bloqueada |
|---|---|---|---|---|---|---|
| DEC-001 | Arquitectura backend | Propuesto | Modular monolith / microservicios | Operación local frente a distribución | arquitectura/overview, backend; ADR-0001 | Fundación backend |
| DEC-002 | API | Propuesto | REST v1 / gateway u otro transporte | Contrato y despliegue independiente | architecture/api; ADR-0002 | Fundación backend |
| DEC-003 | User/Member | Propuesto | Separados / mezclados | PII, multi-colla y tutores | data-model/entities; ADR-0003 | Identidad/personas |
| DEC-004 | Modelo contable | Pendiente | Simple / partida doble | Complejidad y trazabilidad económica | product/treasury; ADR-0006 | Tesorería |
| DEC-005 | Aprobación y contabilización | Pendiente | Misma transición / eventos separados | Saldo, auditoría e idempotencia | treasury; diagrams; ADR-0006 | Gastos |
| DEC-006 | Aprobación propia | Pendiente | Prohibir / permitir / umbral | Separación de funciones | permissions; security | Gastos/tesorería |
| DEC-007 | Pagos parciales | Pendiente | Asignación automática / manual / mixta | Saldos de obligación | treasury; ADR-0006 | Obligaciones |
| DEC-008 | Sobrepagos | Pendiente | Saldo a favor / no asignado / devolver / rechazar | Nuevas entidades y UX | treasury; ADR-0006 | Pagos |
| DEC-009 | Moneda | Pendiente | EUR único / multimoneda | Conversión, redondeo e informes | database; treasury | Modelo económico |
| DEC-010 | Conciliación bancaria | Pendiente | Manual / asistida / automática | Duplicados y confianza bancaria | treasury; ADR-0006 | Integración bancaria |
| DEC-011 | Importación bancaria | Pendiente | CSV / integración / manual | Volumen y seguridad de credenciales | treasury; operations | Banco |
| DEC-012 | Correcciones económicas | Pendiente | Reversión / ajuste / ambos | Inmutabilidad e informes históricos | audit; treasury; ADR-0006 | Movimientos |
| DEC-013 | Periodos y cierre | Pendiente | Abiertos / bloqueados / reapertura autorizada | Control histórico | treasury; ADR-0006 | Tesorería |
| DEC-014 | Donaciones/subvenciones | Pendiente | Sin módulo / entidades específicas | Restricciones, documentos y pagos | treasury | Tesorería |
| DEC-015 | Devoluciones | Pendiente | Solo pago negativo / proceso propio / ambos | Conciliación y obligaciones | treasury; activities | Actividades/tesorería |
| DEC-016 | Tutor–menor | Pendiente | Grant por objeto / rol solo / proveedor legal | Alcance de representación | entities; relationships; security | Personas |
| DEC-017 | Cardinalidad Membership–Member | Pendiente | 1:1 / 1:varios casos de representación | Identidad y permisos | data-model; ADR-0003 | Personas |
| DEC-018 | Datos/consentimiento de menores | Pendiente | Campos y base jurídica por aprobar | Privacidad y cumplimiento | people; security | Personas |
| DEC-019 | PII y retención | Pendiente | Plazo por categoría / borrado / archivo | Cumplimiento y auditoría | security; audit | Personas |
| DEC-020 | Contexto RLS | Propuesto | `SET LOCAL` / alternativas equivalentes | Pools, fail-closed y limpieza | multi-tenancy; ADR-0004 | Multi-tenancy |
| DEC-021 | Selección de colla | Pendiente | Ruta + validación / sesión / token / combinación | UX y autorización | api; multi-tenancy | Identidad |
| DEC-022 | Soporte global | Pendiente | Prohibido / acceso elevado temporal | Riesgo operativo y auditoría | multi-tenancy; audit | Producción |
| DEC-023 | Roles | Pendiente | Fijos / personalizables / mixtos | Gobierno y complejidad | permissions | Autorización |
| DEC-024 | Acceso por objeto | Propuesto | Grants/ABAC específico / solo RBAC | Tutores, cuota propia y documentos | permissions; security | Personas/tesorería |
| DEC-025 | Sesiones JWT | Propuesto | Cookie / otros transportes | CSRF/XSS y logout | security; ADR-0005 | Autenticación |
| DEC-026 | Proveedor de identidad | Pendiente | Local / externo / ambos | Recuperación, MFA y claves | security; environment | Autenticación |
| DEC-027 | MFA | Pendiente | Global / roles sensibles / opcional | Seguridad y fricción | security; permissions | Administración/tesorería |
| DEC-028 | Gestión de claves/tokens | Pendiente | Algoritmos, claves y TTL por aprobar | Rotación y compromiso | security; environment; ADR-0005 | Autenticación |
| DEC-029 | Recuperación de cuenta | Pendiente | Email / admin / proveedor | Suplantación y soporte | security | Autenticación |
| DEC-030 | Almacenamiento documental | Pendiente | Proveedor y modalidad por evaluar | Coste, cifrado y URLs | documents; environment | Documentos |
| DEC-031 | Ciclo documental | Propuesto | Estados/cuarentena documentados; proveedor pendiente | Carga huérfana y malware | documents | Documentos |
| DEC-032 | Retención documental | Pendiente | Por tipo / única / legal | Borrado y auditoría | documents; audit | Documentos |
| DEC-033 | Asistencia | Pendiente | RSVP / check-in / ambos | Calidad de porcentajes | agenda; people; reports | Agenda |
| DEC-034 | Cambios de asistencia | Pendiente | Hasta fecha límite / libre / por organizador | Auditabilidad | agenda | Agenda |
| DEC-035 | Piñas | Pendiente | Solo visual / validación técnica | Seguridad y utilidad | pinyas | Piñas |
| DEC-036 | Versionado de piñas | Pendiente | Snapshot / versionado de evento / borrador | Concurrencia e historial | pinyas | Piñas |
| DEC-037 | Actividades y pagos | Pendiente | Sin pago / obligación externa / vínculo interno | Dependencia de tesorería | activities; treasury | Integración económica |
| DEC-038 | Cancelación/devolución | Pendiente | Política por actividad/tarifa | Pagos y listas de espera | activities; treasury | Actividades |
| DEC-039 | Noticias/audiencia | Pendiente | Todos / roles / personas | Privacidad/notificación | news | Noticias |
| DEC-040 | Notificaciones | Pendiente | Internas / email / push | Canal, consentimiento y coste | news; people | Noticias |
| DEC-041 | KPI e informes | Pendiente | Fórmulas por aprobar | Métricas y exportaciones | reports; módulos | Informes |
| DEC-042 | Concurrencia API | Pendiente | ETag / versión / bloqueo | Conflictos en aprobaciones y piñas | api | Verticales mutables |
| DEC-043 | Borrado lógico y CASCADE | Pendiente | RESTRICT / soft-delete según entidad | Historial y privacidad | data-model | Primeras migraciones |
| DEC-044 | PostgreSQL y asyncpg | Propuesto | Versiones/driver por confirmar | Operación y RLS | database; development | Fundación backend |
| DEC-045 | Operación cloud | Pendiente | Proveedores por evaluar | Coste y resiliencia | deployment | Producción |
| DEC-046 | CI/CD | Pendiente | Herramienta y estrategia por evaluar | Confianza de release | testing; deployment | Producción |
| DEC-047 | Backup, RPO/RTO | Pendiente | Objetivos por aprobar | Recuperación | deployment; database | Producción |
| DEC-048 | Observabilidad y logs | Pendiente | Retención/nivel/herramienta | Incidentes y privacidad | operations | Producción |
| DEC-049 | Saldos iniciales | Pendiente | Carga aprobada / periodo inicial / no migrar | Afecta comparables y balance | treasury; database; ADR-0006 | Tesorería |
| DEC-050 | Impuestos | Pendiente | Fuera de MVP / registro neto / desglose fiscal | Afecta importes y documentos | treasury; ADR-0006 | Tesorería |

Todos los elementos anteriores requieren aprobación pendiente. Solo las tecnologías o comportamientos verificables en el código frontend pueden considerarse implementados.

## Criterio

Un ADR propuesto no se convierte en implementado o confirmado por el hecho de documentarse.
