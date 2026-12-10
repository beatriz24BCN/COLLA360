# Tesorería

## Estado

**Frontend de demostración completado.** No existe persistencia económica, contabilidad, autenticación, autorización ni backend real.

## Experiencias

### Mi situación

La experiencia personal permite consultar únicamente los datos demo de Laura:

- importe pendiente;
- próximas cuotas y vencimientos;
- cuotas pendientes, parciales, pagadas, vencidas o exentas;
- pagos recibidos y pendientes de confirmar;
- aplicaciones y recibos disponibles;
- indicación local de un pago, sin modificar una cuota.

### Gestión de la colla

La mesa de trabajo incluye:

- resumen de pendientes accionables;
- cuotas con búsqueda, filtros, detalle y previsualización de asignaciones;
- cobros y pagos, incluidas aplicaciones, parciales, no asignados y duplicados;
- gastos con captura guiada, justificante local, revisión y decisión demo;
- separación explícita entre aprobación y contabilización;
- movimientos enlazados con su origen;
- conciliación con diferencia no explicada;
- informes y exportación CSV local;
- configuración que muestra opciones bloqueadas por decisiones pendientes.

La vista demo no concede roles ni permisos. Una futura interfaz operativa deberá autorizar cada acción en servidor.

## Modelo demo

| Concepto | Representación actual |
|---|---|
| Obligación | `FeeAssignment` |
| Pago | `TreasuryPayment` |
| Aplicación | `PaymentAllocation` |
| Gasto | `Expense` |
| Estado contable | `AccountingStatus`, separado del estado de revisión |
| Movimiento | `EconomicMovement` |
| Conciliación | `TreasuryReconciliation` |

Los importes de Tesorería se representan en céntimos enteros y con moneda `EUR`.

El detalle mensual coherente suma:

```text
114,00 € = 36,00 € cobrados + 60,00 € pendientes + 18,00 € exentos
```

## Interacciones locales

Son simulaciones de la sesión:

- indicar, confirmar o asignar pagos;
- crear cuotas;
- crear borradores de gasto;
- solicitar cambios, aprobar y rechazar;
- simular contabilización;
- generar CSV;
- navegar entre detalle y listados.

Recargar restaura el dataset demo. Ninguna operación crea un movimiento real, modifica la contabilidad o sube documentos.

## Preparación para backend

La página obtiene su snapshot mediante `DemoTreasuryService`. Las vistas consumen entidades y relaciones estables, cálculos centralizados y estados diferenciados. La sustitución futura debe mantener:

- actor y colla obtenidos de la sesión;
- autorización por acción en servidor;
- idempotencia;
- concurrencia;
- importes y moneda;
- origen de movimientos;
- auditoría;
- documentos privados;
- errores de validación, permiso, conflicto y conexión.

## Decisiones pendientes

No se ha aprobado:

- modelo contable simple o partida doble;
- evento exacto de contabilización;
- separación de funciones;
- autoaprobación o umbrales;
- método de conciliación;
- tratamiento definitivo de sobrepagos, no asignados y reversiones;
- impuestos, moneda múltiple y periodos;
- proveedores de identidad, pago y documentos;
- campos obligatorios o límites de justificantes.

Estas decisiones deben resolverse antes de persistir operaciones reales.
