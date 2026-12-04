# Tesorería

## Estado

**Demostración implementada.** No existe contabilidad persistente.

## Objetivo

Centralizar una futura lectura trazable de obligaciones, pagos, gastos, movimientos bancarios y contabilidad de una colla. La demo solo presenta datos visuales; no ejecuta contabilidad.

## Información y conceptos gestionados

La UI actual representa gastos, cuotas, importes, categorías, presupuestos, cuentas y justificantes. Para el futuro se separan conceptos que no son intercambiables:

| Concepto | Significado propuesto |
|---|---|
| Obligación económica | Importe esperado o exigible, por ejemplo una cuota; no es ingreso |
| Pago | Hecho de cobro o desembolso recibido; puede cubrir una o varias obligaciones |
| Asignación de pago | Relación entre importe pagado y obligación concreta |
| Gasto | Solicitud o registro operativo de salida, con estados y aprobaciones |
| Aprobación | Decisión sobre el gasto; no presupone una contabilización |
| Movimiento bancario | Línea externa o importada de banco/caja |
| Apunte contable | Registro interno sujeto al modelo contable aprobado |
| Conciliación | Relación revisada entre movimiento bancario y apunte/pago interno |
| Reversión/ajuste | Corrección trazable; no sobrescritura del original |

## Comportamiento actual

### Funciones implementadas en UI

### Resumen

- saldo contabilizado;
- referencia bancaria;
- ingresos y gastos mensuales;
- pendientes de aprobación;
- cuotas pendientes;
- gráfico de balance;
- gasto por categoría frente a presupuesto.

Los porcentajes y la etiqueta “Saludable” no son cálculos de negocio auditables.

### Listado de gastos

- lista de gastos;
- búsqueda por concepto, proveedor, responsable, categoría o referencia;
- filtro por borrador, pendiente, aprobado y rechazado;
- visualización de justificante;
- apertura del detalle.

### Alta y validación

El formulario solicita:

- concepto;
- descripción;
- importe;
- fecha;
- categoría;
- proveedor;
- responsable;
- cuenta económica;
- actividad relacionada;
- justificante;
- observaciones.

Valida campos obligatorios e importe positivo. Al finalizar muestra “Formulario validado”, pero **no crea un gasto ni sube el archivo**.

### Edición

Existe un botón “Editar demo”, pero no abre un flujo ni modifica el gasto. La edición real está **pendiente**.

### Estados de gasto

Estados representados:

- `draft`;
- `pending`;
- `approved`;
- `rejected`.

La aprobación y el rechazo modifican únicamente el estado React local. El rechazo exige texto de al menos cinco caracteres.

No existe todavía transición entre gasto aprobado y apunte contable.

### Historial

El dataset incluye mensajes de historial y la UI agrega la decisión demo. No existe historial inmutable ni fecha/usuario técnico estructurado.

### Justificantes

El modelo visual tiene `hasReceipt` y `receiptName`. El botón de documento no descarga ni abre contenido, y el input de archivo no almacena el justificante.

## Acciones actuales

- buscar y filtrar gastos;
- abrir detalle;
- aprobar/rechazar localmente;
- validar un formulario;
- seleccionar un archivo en el navegador.

No hay creación, edición, subida, contabilización, pago, conciliación ni exportación real.

## Reglas económicas observables

Estas ideas están expresadas por la UI:

- un gasto pendiente no reduce el saldo contabilizado;
- una cuota pendiente es una obligación y no entra en el balance hasta cobrarse;
- saldo bancario y saldo contabilizado se muestran separadamente.

Son reglas de presentación del prototipo. Su implementación contable está pendiente.

## Estados futuros propuestos

Las listas son categorías de diseño; no constituyen una máquina de estados aprobada.

### Obligación

```text
draft → issued → partially_paid → paid
                    └→ cancelled
                    └→ exempt
                    └→ overdue, si se aprueba esta dimensión temporal
```

Debe poder conservar saldo pendiente, vencimiento opcional, persona vinculada, motivo de exención y asignaciones.

### Pago

```text
received/imported → allocated → reconciled
                  → partially_allocated
                  → unallocated
```

Un pago parcial puede asignarse por el importe disponible. Un sobrepago requiere decidir entre saldo a favor, obligación adicional, devolución o pago no asignado.

### Aprobación

```text
draft → pending → approved
               → rejected
```

La aprobación debe registrar actor, fecha, versión, resultado y motivo. La edición posterior puede requerir nueva revisión.

### Movimiento bancario

```text
imported → unmatched → matched → reconciled
        → ignored/rejected si se aprueba
```

Importar no contabiliza por sí mismo y una conciliación no debe crear duplicados.

### Apunte contable

Estados y eventos dependen del modelo simple o de partida doble. En cualquier modelo:

- el original no se sobrescribe;
- una corrección genera reversión o ajuste;
- origen e idempotencia identifican la fuente;
- aprobación, pago, importación y contabilización no son sinónimos.

## Donaciones y subvenciones

El dashboard demo muestra “Subvención local” como un movimiento visual. No existe entidad, solicitud, resolución, donante ni estado real.

Si se confirma el producto, deberán modelarse al menos:

- origen: donación o subvención;
- contraparte;
- obligación o expectativa;
- fecha;
- pago recibido;
- restricciones de uso;
- documentación;
- estado administrativo.

No debe inferirse que una donación o subvención anunciada ya sea un ingreso contabilizado.

## Presupuestos

La demo muestra importe real frente a presupuesto por categoría. No existe entidad ni versión de presupuesto.

Decisiones necesarias: periodo, categorías, versión, aprobación, desviaciones y enlace con apuntes.

## Reglas y decisiones futuras

Las siguientes reglas no están implementadas y deberán convertirse en decisiones aprobadas antes del backend:

- asignación de pagos parciales a obligaciones;
- los movimientos bancarios importados no se contabilizan automáticamente;
- la conciliación no debe duplicar ingresos o gastos;
- correcciones mediante reversión o ajuste, sin sobrescribir movimientos contabilizados;
- definición de aprobación frente a contabilización;
- política de sobrepagos;
- moneda y redondeo;
- reversión, anulación y periodos cerrados.
- devolución/reembolso y su relación con pago original;
- donaciones y subvenciones;
- conciliación y periodos de importación;
- política de documentos fiscales.

## Relaciones futuras

- obligación ↔ asignaciones ↔ pagos;
- pago ↔ movimiento bancario ↔ conciliación;
- gasto ↔ aprobaciones ↔ documento;
- gasto o pago ↔ fuente de apunte contable;
- apunte ↔ reversión/ajuste;
- actividad ↔ obligación, solo si el vínculo se aprueba;
- donación/subvención ↔ documento, pago y restricción de uso;
- categoría y cuenta ↔ presupuestos y movimientos.

## Permisos propuestos

- responsable técnico y actor efectivo;
- fecha estructurada de aprobación;
- usuario que creó o modificó;
- versión o secuencia;
- cuenta;
- obligación relacionada;
- documento asociado;
- referencia de movimiento;
- referencia de reversión/ajuste;
- motivo estructurado de rechazo.

Los permisos no deben agruparse en un único `treasury.manage`. Debe poder separarse lectura resumida, lectura sensible, crear/editar, aprobar, contabilizar, conciliar, revertir y exportar. La separación entre creador y aprobador queda pendiente de aprobación.

## Comportamiento futuro

Solo se implementará tras aprobar ADR-0006:

- creación y edición persistentes;
- transiciones autorizadas;
- pagos y asignaciones;
- importación no contable;
- conciliación idempotente;
- contabilización según modelo elegido;
- reversión/ajuste;
- documentos privados;
- informes y exportaciones auditadas.
