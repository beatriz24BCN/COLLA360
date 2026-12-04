# ADR-0001: Modular monolith

- Estado: **Propuesto; pendiente de aprobación formal**
- Fecha: 2026-12-04

## Contexto

COLLA360 necesita backend con módulos de identidad, personas, agenda, tesorería y otros dominios. El equipo actual y el tamaño del producto no justifican microservicios.

## Propuesta

Construir un backend desplegable único con módulos internos por dominio, repositorios tenant-scoped y fronteras lógicas. Es la arquitectura solicitada para evaluación, no una decisión implementada ni una aprobación registrada por el equipo.

## Consecuencias

- menos operación e integración distribuida;
- transacciones locales;
- necesidad de disciplina de dependencias;
- posibilidad de extraer un módulo más adelante si aparece una necesidad verificable.

## Alternativas rechazadas por ahora

- microservicios;
- base de datos por microservicio;
- eventos distribuidos como requisito inicial.

## Aprobación requerida

Confirmar que esta restricción despliega una única aplicación backend inicialmente y que la extracción futura no forma parte de la fase inicial.

## Implementación

No iniciada.
