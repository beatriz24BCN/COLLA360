# Configuración

## Estado

**Demostración implementada en un formulario mínimo.**

## Objetivo

Administrar datos, preferencias y seguridad del espacio de una colla. La demo solo valida nombre e idioma localmente.

## Información gestionada

- nombre de la colla;
- selección de idioma;
- validación de nombre;
- estado de éxito.

El envío comunica explícitamente que no se guardan cambios.

## Acciones disponibles

- editar nombre local;
- elegir idioma;
- validar formulario.

No se guarda ni propaga a la navegación o al resto de módulos.

## Estados

- formulario válido;
- formulario con error;
- cambios demo no guardados.

## Reglas propuestas

- nombre y slug deben validarse por unicidad/control;
- idioma afecta presentación, no datos;
- color/marca pueden requerir límites de accesibilidad;
- cambios de roles o seguridad requieren permisos y auditoría;
- una colla no puede cambiarse a otra organización con el mismo formulario;
- los secretos nunca se editan como preferencias visibles.

## Relaciones

Configuración pertenece a Colla y puede gobernar roles, permisos, documentos, marca, notificaciones e integraciones. Las integraciones y preferencias exactas están pendientes.

## Permisos propuestos

- leer configuración;
- editar perfil de colla;
- gestionar roles;
- gestionar permisos;
- gestionar integraciones;
- cambiar seguridad/retención.

## Comportamiento actual y limitaciones

- no modifica el nombre mostrado en el shell;
- no persiste idioma;
- no gestiona usuarios, roles ni permisos;
- no permite personalización de color o documentos;
- no hay colla activa seleccionable;
- no hay validación de slug ni unicidad.

## Comportamiento futuro pendiente

La navegación describe para configuración:

- datos de la colla;
- roles y permisos;
- preferencias visuales.

Estas capacidades no están implementadas y requieren las fases de tenancy y autorización.
