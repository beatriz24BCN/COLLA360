# Informes

## Estado

**Demostración implementada.**

## Objetivo

Mostrar indicadores operativos y económicos y permitir exportaciones autorizadas. La demo no genera informes reales.

## Información gestionada

- asistencia media;
- ratio de ingresos/gastos;
- cuotas cobradas;
- gráfico económico SVG;
- barras de presupuesto por categoría;
- botones CSV, Excel y PDF.

## Acciones disponibles

Solo existen botones visuales. No hay selección de periodo, cálculo real, generación ni descarga.

## Estados

No hay estados de generación, error, expiración, descarga o exportación auditada.

## Indicadores y fórmulas pendientes

| Indicador demo | Necesita definición |
|---|---|
| Asistencia media | eventos elegibles, RSVP/check-in, cancelaciones, ausencias justificadas, periodo |
| Ratio ingresos/gastos | origen contable, periodo, devoluciones, ajustes |
| Cuotas cobradas | esperado, exento, parcial, sobrepago, fecha efectiva |
| Evolución económica | serie, cuentas y modelo contable |
| Presupuesto por categoría | versión y periodo del presupuesto |

Los valores mostrados no son reproducibles desde todos los registros demo y no deben usarse para aprobar una fórmula.

## Reglas de exportación propuestas

- filtros y periodo explícitos;
- fuente/versión de datos;
- fecha de corte;
- colla fijada;
- permisos por contenido;
- minimización/seudonimización de PII;
- expiración;
- auditoría;
- job asíncrono y estado cuando el volumen lo requiera.

## Relaciones

Los informes consumen agenda, personas, actividades y tesorería; no deben mantener cifras duplicadas sin trazabilidad.

## Permisos propuestos

- ver indicadores agregados;
- ver detalle;
- exportar;
- exportar PII;
- exportar tesorería;
- auditar descarga.

## Comportamiento actual y limitaciones

## Limitaciones

- cifras fijadas o calculadas sobre datasets demo;
- el gráfico no consume una serie temporal persistida;
- los botones de exportación no generan archivos;
- no hay selección real de periodo o formato;
- no hay filtros, cola de exportación o auditoría;
- no debe exportarse PII o datos financieros sin permisos.

## Comportamiento futuro pendiente

Los informes se construirán a partir de consultas tenant-scoped y registros contabilizados. Las exportaciones serán acciones auditables con alcance temporal y permisos específicos.
