# COLLA360 — Fase 1.4: propuesta UX/UI contextual y Mobile First

## 1. Propósito y alcance

Esta propuesta convierte las conclusiones de la auditoría UX/UI de la fase 1.3 en una especificación revisable. Describe una evolución del frontend actual; no reconstruye la aplicación y no define autorización backend.

### Decisiones aprobadas de partida

1. La navegación se organiza según tareas y necesidades, no solo por módulos.
2. El inicio es personal y prioriza información y acciones de la persona.
3. Tesorería tiene una experiencia híbrida:
   - móvil: tareas rápidas y guiadas;
   - escritorio: espacio financiero avanzado;
   - ambas superficies representan el mismo producto.

### Se conserva

- Next.js App Router, React y TypeScript.
- Identidad visual azul, fondos claros, acentos cálidos y estados semánticos.
- Sidebar en escritorio.
- Navegación inferior en móvil.
- Componentes y módulos existentes.
- Datos marcados como demo mientras no exista persistencia.

### No se decide aquí

- Roles o permisos técnicos definitivos.
- Modelo contable.
- Reglas de aprobación, contabilización, conciliación o reversión.
- Relación jurídica tutor-menor.
- Fórmulas de asistencia e indicadores.
- Estados definitivos de piñas, actividades, noticias o documentos.
- Transporte o persistencia de autenticación.

Las referencias a perfiles describen expectativas de UX. El backend deberá autorizar cada consulta y acción.

---

## 2. Principios de diseño

1. **La próxima acción antes que el módulo.**
2. **Móvil para completar; escritorio para profundizar.**
3. **Una operación debe terminar con una confirmación honesta.**
4. **Nunca presentar un cambio local como persistido.**
5. **Mostrar contexto de colla, persona y objeto.**
6. **Ocultar por defecto lo no relevante, no lo necesario por falta de espacio.**
7. **Una tarea sensible requiere revisión y confirmación explícita.**
8. **Estado, texto e icono deben coexistir; el color no basta.**
9. **Una fórmula o saldo debe indicar periodo y significado.**
10. **Los permisos reales se verifican en backend; la UI solo adapta la presentación.**

---

## 3. Arquitectura de información

```mermaid
flowchart TB
    H[Inicio personal]
    H --> N[Próximo compromiso]
    H --> P[Acciones pendientes]
    H --> A[Avisos]
    H --> C[Cambios y actividad relevante]

    P --> AG[Agenda y asistencia]
    P --> AC[Actividades]
    P --> T[Tesorería]
    P --> PI[Piñas]
    P --> NO[Noticias]

    M[Más / Sidebar]
    M --> PE[Personas]
    M --> T
    M --> AC
    M --> NO
    M --> PI
    M --> I[Informes]
    M --> CO[Configuración]
```

### Agrupación por objetivos en escritorio

| Grupo | Destinos | Criterio |
|---|---|---|
| Participar | Inicio, Agenda, Actividades, Noticias | Lo personal y lo comunitario |
| Organizar | Personas, Piñas, asistencia | Coordinación de personas y eventos |
| Gestionar | Tesorería | Gastos, cuotas y documentos |
| Analizar | Informes | Indicadores y exportaciones |
| Administrar | Configuración | Colles, miembros, roles y ajustes UX |

Las rutas actuales se conservan. La agrupación cambia la forma de descubrirlas, no elimina capacidades.

### Agrupación móvil

| Entrada fija | Destino |
|---|---|
| Inicio | Dashboard personal |
| Agenda | Próximos compromisos y respuestas |
| Acción | Menú/contexto de acción principal |
| Avisos | Avisos y comunicados relevantes |
| Más | Módulos disponibles según contexto |

### Contenido de “Más”

Orden recomendado:

1. Personas.
2. Tesorería.
3. Actividades.
4. Noticias — acceso si no está cubierto por Avisos.
5. Piñas.
6. Informes.
7. Configuración.

No significa que todas las opciones deban mostrarse a todas las personas. La disponibilidad real depende de permisos backend; la UX no inventa autorización.

---

## 4. Mapa completo de navegación

## 4.1 Navegación móvil

```mermaid
flowchart LR
    I[Inicio]
    A[Agenda]
    Q[Acción]
    N[Avisos]
    M[Más]

    Q --> QA[Acción primaria contextual]
    QA --> QR[Responder asistencia]
    QA --> QG[Registrar asistencia]
    QA --> QE[Registrar gasto]
    QA --> QN[Crear comunicado]
    QA --> QI[Gestionar invitación]

    M --> P[Personas]
    M --> T[Tesorería]
    M --> AC[Actividades]
    M --> PI[Piñas]
    M --> IN[Informes]
    M --> CO[Configuración]
```

### Botón “Acción”

No es un menú fijo universal. Se resuelve a partir del contexto recibido del backend:

1. tarea pendiente de mayor prioridad;
2. responsabilidades UX conocidas;
3. objeto/contexto actual;
4. fallback: abrir un panel corto con hasta tres acciones disponibles.

Si no hay acción útil:

- el botón abre “Acciones disponibles”;
- si no hay ninguna, muestra un estado vacío explicativo;
- nunca inventa una capacidad.

Ejemplos de destino:

| Perfil UX | Acción sugerida |
|---|---|
| Casteller | Confirmar próximo evento o responder al actual |
| Responsable | Registrar asistencia del grupo/evento |
| Tesorero | Capturar gasto |
| Secretario | Nuevo comunicado |
| Administrador | Gestionar invitación pendiente |
| Tutor | Responder o consultar por el menor seleccionado |

La lógica de prioridad requiere validación; no sustituye una matriz de permisos.

### Cabecera móvil

Elementos:

- identidad COLLA360;
- colla activa;
- contexto de persona representada, si existe;
- acceso a avisos;
- acceso a perfil/sesión;
- búsqueda únicamente cuando haya un caso de uso real.

No se abre un menú lateral completo solo para acceder a una opción frecuente.

## 4.2 Navegación escritorio

Sidebar persistente:

```text
COLLA360
[Colla activa]

PARTICIPAR
  Inicio
  Agenda
  Actividades
  Noticias

ORGANIZAR
  Personas
  Piñas

GESTIONAR
  Tesorería [contador contextual]

ANALIZAR
  Informes

ADMINISTRAR
  Configuración

[estado de demo, si aplica]
[perfil]
```

Reglas:

- cada grupo tiene título semántico;
- el estado activo se comunica por texto/ARIA, además del color;
- el contador solo aparece si representa un conjunto definido y autorizado;
- el sidebar es desplazable en pantallas de poca altura;
- el selector de colla, si aparece, debe cambiar de contexto o no mostrarse como control.

---

## 5. Dashboard personal

## 5.1 Preguntas que debe responder

1. ¿Qué tengo próximamente?
2. ¿Qué debo hacer?
3. ¿Hay un aviso importante?
4. ¿Qué ha cambiado?
5. ¿Dónde puedo realizar la siguiente acción?

## 5.2 Orden de contenido

### 1. Contexto personal

- saludo;
- colla activa;
- persona o menor representado;
- fecha de referencia;
- badge de demo cuando corresponda.

### 2. Próximo compromiso personal

Tarjeta principal:

- tipo: ensayo, actuación o actividad;
- título;
- fecha/hora;
- lugar;
- estado de respuesta;
- cambio reciente, si existe;
- acción principal de un toque.

Ejemplo textual:

```text
TU PRÓXIMO ENSAYO
Jueves · 20:00
Local social
Tu respuesta: pendiente

[Voy] [Quizás] [No voy] [Ver detalle]
```

No implica que se haya aprobado la fórmula o persistencia de asistencia.

### 3. Acciones pendientes

Máximo inicial recomendado:

- 3 tarjetas o filas;
- una acción primaria por fila;
- contador completo enlazado a la lista.

Ejemplos:

- confirmar una actuación;
- responder a un comunicado;
- revisar un gasto asignado;
- completar información pendiente de actividad;
- publicar borrador.

Cada item incluye:

- sujeto;
- tipo de tarea;
- vencimiento o urgencia;
- acción;
- origen.

### 4. Avisos importantes

- urgentes primero;
- máximo 2 visibles;
- “ver todos”;
- lectura/confirmación separada de la simple apertura.

### 5. Actividad relevante

Eventos o noticias personalizados según membresía, grupo o representación, cuando el backend pueda resolverlo.

### 6. Información de la colla

Información general no sensible:

- próximos eventos públicos del espacio;
- cambios relevantes;
- destacados comunitarios.

### 7. Indicadores secundarios bajo expansión

Solo mostrar:

- métricas permitidas;
- fuente y periodo;
- explicación accesible.

Las cifras financieras generales no aparecen por defecto a quien no las necesite.

## 5.3 Estados

| Estado | Contenido |
|---|---|
| Carga | Header estable + skeletons por bloque; sin reordenar drásticamente |
| Error total | Reintentar + conservar navegación + explicación no técnica |
| Error parcial | Bloque afectado con reintento, sin ocultar los demás |
| Sin próximos eventos | “No tienes eventos próximos” + abrir agenda |
| Sin acciones | Confirmación positiva + opción de consultar novedades |
| Sin avisos | Estado breve, sin tarjeta vacía prominente |
| Urgente | Encabezado, texto y icono; no depender solo del rojo |
| Demo | Badge persistente + operación descrita como local |
| Sin datos autorizados | Explicar que no hay elementos disponibles, sin revelar su existencia |

## 5.4 Desktop adicional

El escritorio puede mostrar:

- siguiente evento y lista de acciones en dos columnas;
- actividad reciente;
- métricas autorizadas;
- panel financiero solo para contexto UX financiero aprobado.

La versión de escritorio no debe convertirse en un dashboard universal con todos los KPIs.

---

## 6. Matriz de perfiles, tareas y necesidades

Los perfiles son propuestas UX, no roles aprobados.

| Perfil UX | Consulta habitual | Tareas habituales | Acciones rápidas | Información inicial | Ocultar por defecto | Completar en móvil |
|---|---|---|---|---|---|---|
| Casteller | Agenda, respuesta, comunicados, actividades | Confirmar, leer, inscribirse | Voy/quizás/no voy; abrir aviso | Próximo evento y acción propia | Contactos, tesorería global, configuración | Confirmar, leer, inscribirse |
| Responsable de grupo | Asistentes, pendientes, disponibilidad | Consultar grupo; registrar/solicitar asistencia | Registrar asistencia; enviar recordatorio | Faltas/preguntas de su grupo | Cuotas individuales y administración global | Consulta y registro básico |
| Jefe de colla | Excepciones, preparación de eventos, decisiones | Revisar situación; aprobar tareas asignadas | Resolver pendiente; acceder al evento | Riesgos y decisiones próximas | Datos que no intervengan en la decisión | Revisiones y decisiones acotadas |
| Secretario | Comunicados, convocatorias, membresía informativa | Redactar, programar, publicar, archivar | Nuevo comunicado; ver borradores | Borradores y avisos con plazo | Finanzas y edición técnica salvo acceso aprobado | Crear, revisar y publicar |
| Tesorero | Gastos, documentos, cuotas, saldo, banco | Capturar, clasificar, revisar y conciliar | Nuevo gasto; pendientes; captura | Gastos asignados y excepciones | PII/tareas técnicas no económicas | Captura, consulta y revisión |
| Administrador | Miembros, invitaciones, accesos, configuración | Invitar, configurar, revisar auditoría | Invitación; acceso; revisar error | Cambios administrativos pendientes | No asumir tesorería/PII por administrar | Invitaciones y correcciones simples |
| Tutor | Eventos, avisos, actividades y cuotas del menor | Consultar y actuar en nombre del menor | Cambiar menor; confirmar; pagar si se aprueba | Selector de menor y próximos pasos | Otros menores, directorio global, tesorería general | Consulta y acciones representadas |

### Reglas UX comunes

- una acción representa a “mí” o a una persona menor explícita;
- se muestra el sujeto antes de confirmar;
- el modo tutor nunca hereda información global;
- el administrador no obtiene acceso universal por aparecer como administrador;
- la nomenclatura visible usa responsabilidades comprensibles;
- las capacidades backend pueden ser más granulares que los perfiles visuales.

---

## 7. Recorridos principales

## 7.1 Próximo ensayo y confirmación

```text
Abrir Inicio
→ ver próximo ensayo
→ revisar hora/cambios
→ Voy / Quizás / No voy
→ confirmación persistente con estado y opción Cambiar
```

Si no existe backend persistido, la experiencia debe seguir diciendo “Demo local”, no “Confirmado”.

## 7.2 Consulta de actuación

```text
Inicio o Agenda
→ tarjeta de actuación
→ punto de reunión, horario, estado y cambios
→ respuesta propia
→ información adicional autorizada
```

Participantes, transporte, piña y actividad vinculada son capacidades futuras sujetas a aprobación.

## 7.3 Comunicado

```text
Aviso o Inicio
→ resumen
→ leer detalle
→ acción asociada si existe
→ marcar leído/confirmado
```

No confundir abrir con confirmar ni confirmar con dar consentimiento.

## 7.4 Tutor y menor

```text
Cabecera/contexto
→ elegir menor representado
→ ver solo próximos eventos/avisos/actividades
→ confirmar acción
→ mostrar “Actuando por [nombre]”
→ registrar resultado
```

Se requiere `MemberGuardian` y permisos por objeto en backend, todavía no implementados.

## 7.5 Responsable y asistencia

```text
Acción o Agenda
→ seleccionar evento
→ ver lista relevante por grupo
→ filtrar pendientes
→ registrar respuesta/asistencia
→ revisar excepciones
→ confirmar
```

El modelo debe distinguir RSVP de asistencia real. Esa regla queda pendiente.

## 7.6 Tesorero: capturar gasto

```text
Acción
→ fotografiar/seleccionar justificante
→ importe
→ concepto
→ guardar borrador
→ completar campos restantes cuando convenga
```

El borrador debe comunicar si se ha guardado realmente.

## 7.7 Aprobar o rechazar gasto

```text
Inicio o Tesorería
→ gasto asignado
→ justificante
→ importe, concepto, categoría y responsable
→ comprobaciones pendientes
→ aprobar / rechazar / solicitar corrección
→ confirmación con consecuencias
→ resultado e historial persistente
```

La disponibilidad de “aprobar”, “solicitar corrección” y la separación entre creador/aprobador no están aprobadas.

## 7.8 Actividad e inscripción

```text
Inicio o Actividades
→ actividad
→ aforo y condiciones
→ seleccionar participante
→ revisar coste separado, si existe
→ confirmar inscripción
→ estado y gestión posterior
```

No se asume que inscripción genere obligación, pago o apunte.

---

## 8. Especificación de la acción contextual

## 8.1 Resolución

Entradas UX:

- próxima tarea personal;
- evento actual;
- módulo abierto;
- menor representado;
- acciones pendientes recibidas;
- capacidades autorizadas.

Salida:

- cero acciones: estado vacío;
- una acción clara: botón directo;
- varias: panel de hasta tres opciones ordenadas por urgencia/contexto.

## 8.2 Conductas

- No abrir un menú enorme.
- No ofrecer una acción sin destino válido.
- No repetir la misma acción en menú y pantalla principal si no mejora el acceso.
- Deshabilitar con explicación, nunca ocultar información de por qué una acción conocida no está disponible.
- No mostrar “solo administradores” como sustituto de una política de acceso.

## 8.3 Accesibilidad

- botón mínimo de 44 × 44 px;
- label estable;
- menú con `role` adecuado, Escape, foco inicial y retorno;
- fondo inerte si se abre panel modal;
- estado activo anunciado;
- icono central acompañado de etiqueta.

---

## 9. Tesorería híbrida

## 9.1 Principio funcional

Móvil y escritorio comparten entidades y operaciones. Cambian densidad, orden y herramientas.

Conceptos que no deben confundirse:

- obligación;
- pago;
- asignación de pago;
- gasto;
- aprobación;
- movimiento bancario;
- apunte contable;
- conciliación;
- reversión o ajuste.

La UX no elige cuál genera otro. Cuando el modelo económico esté pendiente, muestra el origen y estado reales sin prometer contabilidad.

## 9.2 Móvil

### Pantalla Tesorería móvil

Orden:

1. acceso a acción central si procede;
2. gastos pendientes o asignados;
3. saldos autorizados;
4. cuotas/obligaciones personales o pendientes;
5. movimientos recientes;
6. acceso a más.

### Capturar gasto

Wireframe:

```text
[←] Nuevo gasto
Paso 1 de 2 · Borrador

[Tomar foto] [Elegir archivo]

Vista previa / nombre / quitar / sustituir

Importe
Concepto

[Guardar borrador] [Continuar]
```

Paso 2:

```text
Detalles
Fecha
Categoría
Proveedor
Responsable
Cuenta
Actividad, si existe
Descripción
Observaciones

[Guardar borrador]
[Enviar a revisión] — solo si el flujo está aprobado
```

Campos obligatorios se determinan en backend/contrato. La propuesta permite completar el borrador progresivamente, sin eliminar campos.

### Revisar gasto

```text
[←] Gasto · referencia

Justificante
Importe y concepto
Estado

Responsable · fecha · categoría
Información de control
Historial

[Solicitar corrección]
[Rechazar]
[Aprobar]
```

Las tres decisiones se muestran solo si están aprobadas y autorizadas. “Aprobar” requiere confirmación. Rechazar/corrección exige motivo con asociación accesible.

### Consultar tesorería

Cards:

- saldo bancario;
- saldo contabilizado;
- diferencia, solo si existe una explicación aprobada;
- gastos pendientes;
- cuotas pendientes;
- movimientos recientes.

No mostrar “saludable” sin fórmula aprobada.

## 9.3 Escritorio

Se conserva espacio avanzado con:

- resumen financiero;
- filtros persistentes;
- tabla semántica de gastos;
- tabla o lista de cuotas;
- proveedores y categorías;
- presupuestos;
- justificantes;
- aprobaciones;
- movimientos bancarios;
- conciliación;
- informes;
- exportaciones.

### Estructura

```text
Resumen | Gastos | Ingresos y pagos | Cuotas | Banco | Presupuestos | Informes
```

La disponibilidad y nomenclatura final dependen de ADR y contratos. No se propone implementar conciliación o partida doble antes de aprobación.

### Tabla responsive

- tabla real con headers/relaciones;
- fila seleccionable;
- columnas críticas siempre visibles: concepto, importe, estado;
- filtros por estado, categoría, cuenta, proveedor, responsable, fecha;
- configuración de columnas;
- acciones de fila explícitas;
- vista detalle en panel lateral.

En anchos insuficientes, cambia a cards semánticas con los mismos datos, no a scroll horizontal no anunciado.

## 9.4 Estados demo frente a operación real

Siempre mostrar uno de:

- **Demo:** “No se ha creado, aprobado ni contabilizado ningún registro”.
- **Borrador:** “Guardado, no enviado”.
- **Procesando:** spinner + texto, acción bloqueada idempotente.
- **Guardado:** confirmación persistida y referencia.
- **Error:** conservar entradas y explicar recuperación.

Nunca usar “Formulario validado” para significar “Gasto creado”.

---

## 10. Mejoras por módulo

## 10.1 Agenda y asistencia

- Móvil empieza en lista, no en cuadrícula mensual.
- Calendario compacto disponible como cambio de vista.
- Filtros: próximos, míos, representados, histórico.
- RSVP accesible con controles de 44 px.
- Detalle de ensayo/actuación con cambios destacados.
- Distinguir “respuesta” y “asistencia real”.
- Tutor puede actuar solo por menores seleccionados.
- Responsable ve pendientes del evento por grupo, si está autorizado.
- No calcular porcentajes hasta aprobar fórmula.

## 10.2 Personas

- Directorio básico separado de ficha sensible.
- Búsqueda por nombre/rol/posición.
- Filtros de grupo y disponibilidad.
- Perfil con acciones contextuales.
- Correo/teléfono convertidos en acciones solo cuando estén disponibles/autorizados.
- Menor: contexto y alcance de representación visibles.
- Tutor: selector del menor, no tarjeta fija dentro de un directorio abierto.
- Estados de cuenta, membership y persona presentados con nombres distintos.

## 10.3 Actividades

- Tarjeta conserva fecha, lugar, aforo, precio/condición y estado.
- Inscripción confirma participante y resultado.
- Contador se actualiza solo después de persistencia.
- Lista de espera, cancelación, tarifa y reembolso permanecen pendientes.
- Pago, si existe, se presenta separado de inscripción.
- Integración con agenda posible, no obligatoria.

## 10.4 Noticias y avisos

- “Avisos” se centra en lo relevante para la persona.
- Estado leído/confirmado visible.
- Prioridad y acción asociada.
- Secretario obtiene flujo de borrador, previsualización y audiencia como propuesta.
- Audiencia, canales y notificaciones requieren aprobación.
- Preferencia local no debe mostrarse como guardada.

## 10.5 Piñas

- En móvil, selección por mapa o lista textual.
- Panel inferior al seleccionar posición.
- Solo personas elegibles y disponibles, según reglas futuras.
- Evitar duplicados en una estructura.
- Estados visuales acompañados por texto/icono.
- Versión, publicación, snapshot y concurrencia pendientes.
- No se elimina el editor visual.

## 10.6 Informes

- Primero: pregunta de negocio, periodo y fuente.
- Cada cifra incluye fórmula/definición accesible.
- Gráficos con tabla o lista equivalente.
- Filtros y exportación conservados en escritorio.
- Móvil prioriza resumen; exportación como tarea secundaria.
- Exportación de PII o tesorería requiere autorización y auditoría.

## 10.7 Configuración

- Separar perfil de colla de administración.
- Secciones: espacio, personas, accesos, preferencias, seguridad, documentos.
- Cambios muestran impacto y requieren confirmación si son sensibles.
- No ofrecer roles/permisos como simples etiquetas si no existe contrato backend.
- “Guardar” solo aparece cuando existe persistencia.

---

## 11. Componentes reutilizables propuestos

Estos componentes son especificación UX; no deben crearse hasta aprobación e implementación.

| Componente | Responsabilidad |
|---|---|
| `ContextHeader` | Colla, persona, menor representado, demo/perfil |
| `PersonalNextAction` | Próximo evento o tarea con acción |
| `TaskQueue` | Acciones pendientes priorizadas |
| `ContextualActionButton` | Acción central móvil |
| `NoticeCard` | Aviso, urgencia, lectura y relación |
| `StatusPill` | Etiqueta + icono + color + texto accesible |
| `EventListCard` | Evento y RSVP |
| `AttendanceControl` | Respuesta o asistencia, sujeto explícito |
| `PersonCard` | Información básica según nivel permitido |
| `PersonContextSwitcher` | Selección del menor representado |
| `ExpenseCaptureFlow` | Foto/archivo → importe/concepto → borrador |
| `ExpenseReviewPanel` | Documento, controles, decisión y confirmación |
| `ResponsiveRecord` | Tabla en escritorio, cards en móvil |
| `AttachmentPicker` | Cámara/archivo, preview, replace, remove, progreso |
| `AccessibleDialog` | Focus, inert, Escape, restauración y anuncio |
| `BottomSheet` | Acción móvil con safe areas y drag opcional no crítico |
| `MetricDefinition` | Valor, fuente, periodo y descripción |
| `EmptyState` | Significado y siguiente acción |
| `ErrorState` | Error, reintento, conservación de datos |
| `SaveState` | Demo, borrador, guardando, guardado, error |

### Reglas de componentes

- no duplicar estilos de estados;
- no codificar permisos en el componente visual;
- aceptar estado, mensajes y acciones desde el contenedor;
- usar texto e icono, no solo color;
- tener estados loading/disabled/error;
- controlar foco dentro de overlays;
- conservar el estado de formulario ante errores.

---

## 12. Wireframes textuales de pantallas prioritarias

## 12.1 Inicio móvil

```text
┌──────────────────────────────┐
│ COLLA360 · Colla             │
│ Actuando como: Laura          │
├──────────────────────────────┤
│ TU PRÓXIMO COMPROMISO         │
│ Ensayo general · jueves       │
│ 20:00 · Local social          │
│ Estado: pendiente             │
│ [Voy] [Quizás] [No voy]       │
├──────────────────────────────┤
│ Tienes 2 acciones             │
│ Gasto pendiente [Revisar]     │
│ Comunicado [Leer]             │
├──────────────────────────────┤
│ Aviso importante              │
│ Cambio de hora en la diada    │
├──────────────────────────────┤
│ Esta semana                   │
│ [actividades y eventos]       │
├──────────────────────────────┤
│ Resumen [expandir]            │
└──────────────────────────────┘
│ Inicio Agenda [+] Avisos Más  │
└──────────────────────────────┘
```

## 12.2 Agenda móvil

```text
Próximos | Todos | Histórico
[← rango de fechas →]

JUE 3
Ensayo general
20:00 · Local social
Confirmados 74
[Voy] [Quizás] [No voy]

DOM 6
Actuación · Cambio de hora
12:00 · Plaça
[Ver detalle y responder]

[Vista calendario]
```

## 12.3 Detalle de gasto móvil

```text
← Gasto
G-2026-048 · Pendiente

[Vista previa del justificante]

386,40 €
Revisión anual material
Joan · Material · 30 nov

Descripción
Comprobaciones
Historial

[Solicitar corrección]
[Rechazar]
[Aprobar]
```

## 12.4 Tesorería escritorio

```text
TESORERÍA                         [+ Nuevo gasto] [Exportar]

[Saldo banco] [Saldo contable] [Pendientes] [Cuotas]

Gastos | Pagos | Cuotas | Banco | Presupuesto | Informes
Filtros: búsqueda · fecha · estado · categoría · proveedor

CONCEPTO             FECHA    ESTADO     IMPORTE    JUSTIFICANTE
...
```

## 12.5 Tutor

```text
Actuando por: [Pau Roca ▼]

Próximo de Pau
Ensayo de canalla · viernes
[Pau irá] [Quizás] [No irá]

Avisos de Pau
Actividad pendiente
```

Cambiar de menor debe mostrar una confirmación/contexto si existe una acción en curso.

---

## 13. Estados y feedback

## 13.1 Estados de carga

- navegación y estructura permanecen;
- skeleton coherente con el bloque final;
- las acciones que dependen del dato quedan deshabilitadas;
- no anunciar “vacío” antes de completar carga;
- un bloque puede fallar sin colapsar la página.

## 13.2 Errores

- conservar entradas;
- indicar campo y recuperación;
- resumen de formulario enfocable;
- primera entrada inválida recibe foco;
- mensaje comprensible, no error técnico;
- opción reintentar cuando tenga sentido.

## 13.3 Éxito

- nombre del objeto;
- resultado exacto: “borrador guardado”, “respuesta registrada”;
- indicador visual y `role=status`;
- acción siguiente;
- no convertir validación local en persistencia.

## 13.4 Datos demo

El badge debe explicar:

- los datos son ficticios;
- los cambios son locales si lo son;
- no se han creado pagos, gastos, documentos o asistencias reales.

## 13.5 Vacío

Patrón:

```text
No tienes acciones pendientes.
Puedes consultar la agenda o volver cuando haya novedades.
[Ver agenda]
```

No usar ilustraciones grandes que oculten el objetivo.

---

## 14. Accesibilidad y responsive

## 14.1 Objetivo

Diseñar como referencia WCAG 2.2 AA y complementar con pruebas manuales.

## 14.2 Navegación y foco

- foco visible alto contraste;
- menú móvil inerte cuando está cerrado;
- focus trap completo;
- Escape cierra overlays;
- restaurar foco al disparador;
- no solapar foco con bottom nav;
- `aria-current` en Inicio, Agenda, Avisos o Más según corresponda.

## 14.3 Formularios

- `required`/`aria-required`;
- ID único en error y `aria-describedby`;
- resumen de errores enfocable;
- primer error recibe foco;
- input de archivo con focus visible;
- nombre del archivo seleccionado;
- acción quitar/sustituir;
- texto mínimo de 16 px en controles para evitar zoom móvil.

## 14.4 Tablas y gráficos

- tabla semántica en escritorio;
- cards con definición y labels en móvil;
- encabezados asociados;
- no depender de hover;
- datos de gráfico en texto/tabla;
- estado de color acompañado por icono/texto.

## 14.5 Color y tipografía

- contraste mínimo 4.5:1 para texto normal;
- contraste 3:1 para elementos gráficos relevantes;
- metadatos no menores de 12–13 px;
- controles de 16 px;
- títulos jerárquicos sin saltos de nivel;
- texto ampliable al 200 % sin pérdida.

## 14.6 Táctil y responsive

- 44 × 44 px mínimo cuando sea posible;
- 8–12 px de separación entre controles;
- safe-area en navegación, drawers y hojas;
- `100dvh` para overlays;
- sin scroll horizontal accidental;
- breakpoint basado en espacio real del componente;
- tabla cambia a cards antes de cortar datos;
- acciones principales alcanzables con una mano.

---

## 15. Plan de implementación por entregas

El orden respeta la prioridad solicitada y evita depender de módulos funcionales no aprobados.

## Entrega 1 — Navegación global

Dependencias: ninguna visual adicional.

- Nueva estructura de bottom navigation.
- Sidebar agrupado.
- Header contextual.
- Menú “Más”.
- Acción contextual.
- Accesibilidad de foco.

Criterio: todas las rutas existentes siguen accesibles y no se presentan capacidades no disponibles.

## Entrega 2 — Dashboard personal

Dependencias: Entrega 1; contratos de datos pueden mantenerse demo.

- Próximo compromiso.
- Acciones.
- Avisos.
- Actividad.
- Estados loading/error/vacío/demo.

Criterio: las estadísticas sensibles no aparecen de forma general y cada acción explica su resultado.

## Entrega 3 — Agenda móvil

Dependencias: Entrega 2; estado de demo o API futura.

- Lista principal.
- Evento personal.
- respuesta accesible.
- detalle.
- estados y confirmaciones.

Criterio: responder desde Inicio o Agenda y no perder el contexto.

## Entrega 4 — Tesorería híbrida

Dependencias: Entregas 1–2; campos y decisiones económicas pendientes.

Subentrega 4A:

- captura de justificante;
- importe/concepto;
- borrador claramente local/demo;
- accesibilidad de formulario.

Subentrega 4B:

- detalle y revisión;
- aprobación/rechazo/corrección según flujo aprobado;
- historial.

Subentrega 4C:

- consulta móvil;
- workspace escritorio;
- responsive table/cards;
- informes y export placeholders claramente no operativos.

Criterio: una operación demo nunca parece real y no se codifica una transición contable no aprobada.

## Entrega 5 — Personas y tutor-menor

Dependencias: modelo de representación y permisos aprobados para datos reales.

- niveles de ficha;
- contexto de persona;
- selector de menor;
- permisos visuales por objeto;
- asistencia/actividad representada.

Criterio: el usuario sabe siempre por quién actúa y solo ve el ámbito autorizado.

## Entrega 6 — Avisos y actividades

Dependencias: Entregas 1–3.

- lista de avisos;
- lectura/confirmación;
- actividad e inscripción;
- estados y feedback.

## Entrega 7 — Piñas

Dependencias: reglas técnicas/versionado aprobados.

- selector/lista móvil;
- bottom sheet;
- asignación;
- validaciones;
- versión/borrador/publicación según decisión.

## Entrega 8 — Informes y configuración

Dependencias: fórmulas, exportaciones, roles y configuración aprobados.

- métricas explicadas;
- datos tabulares equivalentes;
- exportación;
- configuración por áreas.

---

## 16. Riesgos de implementación

1. **Falsa finalización:** botones y mensajes pueden representar persistencia inexistente.
2. **Permisos visuales:** ocultar módulos no equivale a autorizar.
3. **Contexto ambiguo:** olvidar si se actúa por uno mismo o por un menor.
4. **Reglas económicas:** aprobar, pagar y contabilizar pueden confundirse.
5. **Densidad dual:** duplicar páginas móvil/escritorio crea divergencia.
6. **Overlays accesibles:** bottom sheets complejas pueden romper foco.
7. **Hard-coded personalization:** convertir ejemplos en reglas de perfil.
8. **Métricas demo:** pareceran verdad si se presentan sin fuente o periodo.
9. **Navegación por icono:** reducir demasiado los labels afecta comprensión.
10. **Carga de formularios:** progresivo no significa campos opcionales.

---

## 17. Decisiones UX propuestas

Estas propuestas derivan de la auditoría y requieren aprobación visual/funcional:

1. Navegación móvil `Inicio | Agenda | Acción | Avisos | Más`.
2. Sidebar escritorio agrupado por objetivos.
3. Inicio orientado a próxima acción y no a KPIs generales.
4. Acción central resuelta por contexto.
5. Lista móvil como vista principal de Agenda.
6. Contexto explícito para tutor/menor.
7. Captura progresiva de gastos con justificante primero.
8. Revisión separada de captura y de consulta.
9. Cards móviles y tablas semánticas en escritorio.
10. Página y componentes comunes con presentación adaptativa.
11. Menú Más para módulos de uso menos frecuente.
12. Badges demo y estados de guardado inequívocos.
13. Indicadores con fuente, periodo y fórmula.
14. Acciones sensibles mediante confirmación y feedback.

---

## 18. Decisiones que requieren aprobación

### Producto y navegación

- Prioridad exacta de acción contextual.
- Qué se considera aviso urgente.
- Número máximo de acciones en Inicio.
- Qué métricas ve cada perfil.
- Nomenclatura visible de Avisos/Noticias.

### Agenda y asistencia

- RSVP frente a asistencia real.
- Plazo de cambios.
- Historial y porcentaje.
- Respuesta por tutor.

### Personas

- Alcance de representación del tutor.
- Datos visibles en cada nivel.
- Estados de membership/persona.
- Acciones de contacto.

### Tesorería

- Campos obligatorios para guardar borrador.
- Campos obligatorios para enviar.
- Acciones de solicitar corrección.
- Separación creador/aprobador.
- Qué significa aprobar.
- Conciliación, contabilización, devoluciones y sobrepagos.
- Qué saldos ve cada perfil.

### Piñas

- Validación técnica de asignaciones.
- Menores y posiciones.
- Versionado, publicación y snapshot.

### Informes

- Fórmula y periodo de cada indicador.
- Exportación y permisos.
- Representación gráfica y textual.

---

## 19. Pantallas que se implementarán primero

1. Shell móvil y navegación global.
2. Dashboard personal.
3. Agenda/lista móvil.
4. Captura de gasto móvil.
5. Revisión de gasto.
6. Tesorería móvil resumida.
7. Tesorería escritorio avanzada.

Después:

8. Contexto tutor-menor.
9. Personas.
10. Avisos/noticias.
11. Actividades.
12. Piñas.
13. Informes.
14. Configuración.

---

## 20. Criterios de aceptación

### Navegación

- Las cinco entradas móviles son visibles en 320 px.
- Cada destino contextual se puede entender sin icono.
- Todas las rutas activas exponen estado programático.
- Más no requiere conocer la arquitectura del sistema.
- No hay elementos ocultos focusables.

### Dashboard

- El primer bloque responde “qué tengo próximamente”.
- Se prioriza una acción real o demo claramente identificada.
- No muestra tesorería global sin contexto.
- Existen estados carga, error, vacío, urgente y demo.

### Agenda

- RSVP alcanza 44 × 44 px.
- La lista es la experiencia principal en móvil.
- Respuesta, estado y sujeto quedan visibles.
- El evento se actualiza después de persistencia, no antes de manera engañosa.

### Tesorería

- La captura rápida conserva campos avanzados.
- Un archivo seleccionado se muestra, puede sustituirse y anunciarse.
- Móvil no necesita scroll horizontal accidental.
- Escritorio mantiene tabla, filtros y análisis.
- No aparece “guardado”, “aprobado” o “contabilizado” sin operación real.
- Aprobación y contabilización no se presentan como equivalentes.

### Tutor

- La persona representada es visible antes de cada acción.
- No se enumeran menores fuera del ámbito autorizado.
- Cambiar de menor no conserva silenciosamente una acción del anterior.

### Accesibilidad

- Navegación por teclado completa.
- Foco atrapado y restaurado en overlays.
- Errores asociados a campos.
- Estado comunicado por texto y ARIA.
- Gráficos tienen alternativa textual/tabular.
- Controles táctiles mínimos de 44 px cuando sea posible.
- Contraste WCAG 2.2 AA.
- Contenido operable al 200 % sin pérdida esencial.

### Calidad visual

- Se conservan azul profundo, superficies claras y acentos actuales.
- No se introduce una plantilla genérica.
- Los módulos comparten componentes y estados.
- Móvil simplifica densidad; no elimina capacidades.

---

## 21. Orden recomendado de desarrollo

```mermaid
flowchart LR
    N[1. Navegación y shell accesible]
    N --> D[2. Dashboard personal]
    D --> A[3. Agenda móvil]
    A --> T1[4. Tesorería: captura]
    T1 --> T2[5. Tesorería: revisión]
    T2 --> T3[6. Tesorería: consulta híbrida]
    T3 --> P[7. Personas y tutor]
    P --> C[8. Avisos y actividades]
    C --> PI[9. Piñas]
    PI --> R[10. Informes y configuración]
```

Las fases 4–10 deben fraccionarse además cuando dependan de ADR, contratos API o permisos. El diseño visual puede prepararse, pero las transiciones sensibles no deben simular persistencia.

---

## 22. Recomendación final

La evolución debe convertir COLLA360 de un conjunto de módulos en una herramienta de “próxima acción”. La identidad actual se conserva, pero cambia la prioridad: primero contexto, tarea y confirmación; después navegación y métricas.

La mayor mejora no consiste en reducir pantallas, sino en:

- mostrar menos información irrelevante;
- hacer accesibles las tareas frecuentes;
- diferenciar demo de operación real;
- mantener un modelo coherente entre móvil y escritorio;
- representar explícitamente por quién se actúa;
- no decidir desde UX reglas económicas, técnicas o de seguridad que siguen pendientes.

Esta propuesta está lista para revisión conjunta. Su aprobación autorizaría el siguiente paso de diseño/implementación frontend por entregas; no aprueba backend, permisos, fórmulas contables ni modelos todavía pendientes.
