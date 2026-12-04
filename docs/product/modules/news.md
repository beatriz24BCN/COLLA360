# Noticias

## Estado

**Demostración implementada.**

## Objetivo

Centralizar comunicados, avisos y cambios relevantes de la colla. La demo solo presenta un feed y preferencias locales.

## Información gestionada

- noticia destacada;
- feed de publicaciones;
- categorías;
- autor y fecha;
- marcar como leído;
- preferencias locales de notificación.

## Acciones disponibles

- leer contenido;
- marcar posts secundarios como leídos;
- activar/desactivar preferencias locales.

No existen creación, edición, publicación, archivo ni envío.

## Estados

La demo solo conoce “leído/no leído” localmente. Estados futuros de publicación como borrador, publicado, archivado y cancelado requieren aprobación.

## Reglas propuestas

- cada publicación pertenece a una colla;
- autor debe relacionarse con actor autenticado;
- fecha de publicación debe ser UTC;
- lectura por persona/membership debe conservarse de forma separada;
- audiencia puede ser todos, roles o personas si se confirma;
- cambios de horario pueden requerir prioridad y notificación;
- adjuntos siguen el ciclo privado de documentos.

## Relaciones

- publicación ↔ colla;
- publicación ↔ autor;
- publicación ↔ audiencia;
- publicación ↔ lectura;
- publicación opcional ↔ evento, actividad o documento.

## Permisos propuestos

- leer;
- crear borrador;
- publicar;
- editar/corregir;
- archivar;
- gestionar audiencia;
- enviar notificación;
- auditar lecturas cuando sea necesario.

## Comportamiento actual y limitaciones

- posts estáticos;
- autor expresado como texto, no relación;
- lectura local;
- preferencias explícitamente no guardadas;
- sin editor, borradores, publicación o adjuntos;
- sin comentarios;
- sin segmentación de audiencia.

## Comportamiento futuro pendiente

Las publicaciones, estados y lecturas deberán pertenecer a una colla. La audiencia, por ejemplo todos/roles/personas, y las notificaciones externas siguen pendientes de decisión.
