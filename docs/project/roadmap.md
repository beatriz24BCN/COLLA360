# Roadmap completo

## Estado de fases

- Frontend, diseño responsive y demo funcional: **COMPLETADO**.
- Fundamentos backend: pendiente.

Las fases backend permanecen pendientes de implementación.

| Fase | Dependencias | Resultado esperado | Criterio de finalización |
|---|---|---|---|
| 1. Documentación y decisiones | Ninguna | Documentación y ADR revisados | Aprobación explícita de arquitectura y reglas críticas |
| 2. Fundación backend | Fase 1 | FastAPI, configuración, DB, Alembic, health checks, Compose | Backend arranca y conecta con PostgreSQL |
| 3. Identidad y multi-tenancy | Fase 2 | Colla, User, Membership y aislamiento base | Tests impiden acceso entre colles |
| 4. Autenticación | Fase 3 | Access y refresh tokens | Rotación, expiración y revocación probadas |
| 5. Roles y seguridad | Fases 3–4 | RBAC, RLS, CSRF/CORS y auditoría | Pruebas negativas de autorización y tenancy |
| 6. Personas | Fase 5 | Miembros, tutores y contactos | PII y acceso de menor cubiertos por autorización |
| 7. Agenda | Fase 6 | Ensayos, actuaciones y asistencia | CRUD tenant-scoped y RSVPs auditables |
| 8. Actividades sin flujo económico | Fases 6–7 | Actividad, participantes, inscripción, aforo y estados | Sin tocar obligaciones, pagos ni contabilidad |
| 9. Tesorería | Fase 5 y aprobación del ADR-0006 | Fundamentos económicos aprobados, cuentas, obligaciones, gastos y movimientos | Invariantes y transición aprobación/contabilización aprobadas |
| 10. Integración económica de actividades | Fases 8–9 y decisiones de pagos | Obligaciones, pagos y devoluciones vinculados a actividad si se aprueban | Asignaciones y excepciones económicas probadas |
| 11. Documentos | Fase 5; documentos económicos dependen de fases 9–10 | Almacenamiento privado y URLs firmadas | Ciclo completo, acceso y limpieza de huérfanos verificados |
| 12. Noticias | Fases 5–6 | Publicaciones y lectura | Publicación y privacidad por colla |
| 13. Piñas | Fase 6 | Diseños, posiciones y versiones | Versiones y concurrencia resueltas; reglas técnicas aprobadas |
| 14. Informes | Fases 7–13 | Indicadores y exportaciones | Fórmulas aprobadas y datos agregados autorizados |
| 15. Integración Next.js | Cada módulo backend | Sustitución gradual de demos | Un módulo conectado sin romper otros |
| 16. Preparación producción | Todas | Operación, observabilidad, backup, seguridad | Checklist de release y pruebas de recuperación |

Las actividades pueden existir inicialmente sin precio, pago u obligación. Si el producto confirma esa integración, se implementa en la fase 10 después de aprobar el modelo económico; no se debe simular una relación contable provisional.

## Dependencias críticas aún no resueltas

- modelo contable;
- política de sobrepagos;
- proveedores y monedas;
- conciliación bancaria;
- MFA;
- retención documental;
- objetivo de recuperación;
- canal real de almacenamiento privado.
- definición de la integración entre actividades y tesorería.
