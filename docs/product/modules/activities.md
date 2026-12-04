# Actividades

## Estado

**Demostración implementada.**

## Objetivo

Organizar actividades sociales, formativas o de participación y, de forma separada, decidir si alguna integra pagos. La demo permite simular inscripción sin cobro.

## Información gestionada

- tarjetas de actividades;
- fecha, ubicación, categoría y precio;
- aforo e inscritos;
- plazas libres;
- inscripción y baja local.

## Acciones disponibles

- inscribirse;
- desinscribirse.

La lista de personas y los contadores no se actualizan realmente.

## Estados

Existe una constante `open`, no usada como ciclo de estados. Estados futuros como borrador, abierta, cerrada, cancelada, lista de espera o completada requieren decisión.

## Reglas observadas

La UI declara que una inscripción de demo no cobra ni modifica cuotas o movimientos. Esto es una separación importante de producto: inscribirse no supone automáticamente registrar un ingreso.

## Relaciones

- actividad y participante;
- actividad y aforo;
- actividad y agenda, si se aprueba;
- actividad y obligación/pago, solo tras aprobar DEC-037;
- actividad y devolución, solo con política económica aprobada.

## Integración económica propuesta

Opciones no aprobadas:

1. actividad sin flujo económico;
2. obligación externa sin contabilidad interna;
3. obligación/pago propio integrado con tesorería;
4. integración posterior con pasarela.

Ninguna opción implica automáticamente ingreso contable. Una inscripción confirmada puede ser distinta de un pago.

## Permisos propuestos

- leer actividades;
- crear/editar/cancelar;
- inscribirse por sí mismo;
- inscribir a representado;
- gestionar aforo/lista de espera;
- consultar pagos propios;
- gestionar pagos, solo si se aprueba integración.

## Comportamiento actual y limitaciones

- actividades codificadas;
- sin persistencia;
- sin lista real de inscritos;
- sin pagos;
- sin lista de espera;
- sin cancelación o reembolso;
- sin vínculo contable;
- el contador de inscritos no cambia al pulsar.

## Comportamiento futuro y confirmaciones necesarias

Deben decidirse:

- si una actividad tiene obligación de pago;
- quién puede cancelar;
- gestión de espera;
- precios por edad o categoría;
- overbooking;
- relación entre inscripción, pago y movimiento.
