# ADR-0006: Modelo contable

- Estado: **Pendiente**
- Fecha: 2026-12-04

## Hechos de UI

- saldo bancario y contabilizado se muestran separadamente;
- un gasto pendiente no cambia el saldo contabilizado;
- una cuota pendiente es una obligación y no un ingreso;
- aprobar o rechazar solo cambia estado local demo.

## Requisitos de diseño planteados

- los pagos parciales se asignan a obligaciones;
- una importación bancaria no contabiliza automáticamente;
- la conciliación no duplica operaciones;
- correcciones mediante reversión o ajuste;
- nunca sobrescribir movimientos contabilizados.

## Decisión pendiente

### Alternativa A: contabilidad simple

Movimientos internos por cuenta con signo, origen, fecha y correcciones.

Consecuencias:

- menor complejidad inicial;
- adecuada si la colla no requiere plan contable formal;
- obliga a invariantes manuales para duplicados, saldos y categorías;
- puede requerir migración posterior si se necesitan asientos equilibrados.

### Alternativa B: estructura inspirada en partida doble

Cuentas, asientos y líneas con débitos/créditos equilibrados.

Consecuencias:

- mayor trazabilidad y controles de balance;
- soporte más natural para ajustes y periodos cerrados;
- mayor complejidad de UX y de modelado;
- exige mapear cada origen de operación y explicar conceptos a usuarios no contables.

No se elige ninguna alternativa en esta fase.

También se debe decidir:

- moneda;
- sobrepagos;
- saldos iniciales;
- periodos cerrados;
- aprobación frente a contabilización;
- importaciones;
- impuestos;
- anulación y reembolso;
- conciliación.

## Proceso y eventos a separar

| Evento | Efecto potencial | No implica automáticamente |
|---|---|---|
| Crear gasto | borrador/revisión | asiento |
| Aprobar gasto | autorización | pago ni asiento |
| Recibir pago | relación con obligación | ingreso contable |
| Importar banco | movimiento externo | apunte |
| Conciliar | asociación verificada | nueva entrada duplicada |
| Contabilizar | apunte según modelo elegido | movimiento bancario |
| Revertir/ajustar | corrección trazable | modificación del original |

## Criterios de decisión

- necesidades reales de informe;
- usuarios capaces de operar el flujo;
- reconciliación con banco;
- carga de mantenimiento;
- capacidad de auditoría;
- posible obligación contable externa;
- evolución futura.

## Invariantes comunes, pendientes de ratificación

- identificador de origen/idempotencia;
- no duplicar por retries;
- no sobrescribir apuntes contabilizados;
- corrección mediante entidad nueva;
- permisos separados para aprobación y contabilización;
- importes `Numeric`, moneda explícita y política de redondeo;
- transacción común para origen, apunte y auditoría cuando corresponda.

## Restricción

No crear migraciones económicas hasta aprobar este ADR.
