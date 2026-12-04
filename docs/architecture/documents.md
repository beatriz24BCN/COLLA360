# Documentos privados

## Estado actual

La UI de tesorería muestra nombres de factura y un input PDF/JPG/PNG. No se carga, guarda, escanea, descarga ni autoriza ningún archivo.

## Diseño futuro

Los metadatos se guardarán tenant-scoped en PostgreSQL y el contenido en almacenamiento privado.

```text
<colla_id>/<document_id>/<nombre-sanitizado>
```

## Estados propuestos

```text
requested → uploaded → validating → active
    │            │          │
    └────────────┴──────────┴→ rejected
active → revoked
```

`requested`, `uploaded`, `validating`, `rejected`, `active` y `revoked` son estados de diseño, no un esquema aprobado.

## Metadatos mínimos propuestos

- `id`, `colla_id`;
- recurso y tipo asociado;
- actor que solicita;
- estado;
- nombre original saneado;
- MIME declarado y verificado;
- tamaño;
- checksum;
- clave de almacenamiento interna;
- expiración de URL/carga;
- resultado de escaneo;
- fechas de carga, activación, revocación;
- motivo de rechazo;
- idempotency key o referencia de carga.

## Ciclo completo previsto

```mermaid
sequenceDiagram
    participant C as Cliente
    participant A as API
    participant S as Almacenamiento
    C->>A: Solicitar carga con idempotency key
    A->>A: Autorizar tenant, objeto y permiso
    A->>A: Crear metadata requested
    A->>S: Preparar URL temporal vinculada al ID
    A-->>C: URL firmada
    C->>S: Subir
    C->>A: Confirmar carga
    A->>S: Verificar existencia, tamaño, MIME y checksum
    alt Verificación o escaneo falla
        A->>A: Marcar rejected
        A-->>C: Rechazo
    else Verificación válida
        A->>A: Marcar validating
        A->>S: Escanear o poner en cuarentena
        A->>A: Marcar active
        A-->>C: Documento disponible
    end
```

## Controles

- autorización antes de generar URL;
- URL firmada, corta y de un solo propósito;
- MIME validado por contenido;
- tamaño máximo;
- nombre sanitizado;
- checksum;
- cuarentena/escaneo;
- no exponer claves del proveedor;
- auditoría de accesos sensibles;
- borrado y retención aprobados.

### Descarga

1. Autenticar.
2. Verificar colla y objeto asociado.
3. Verificar permiso de lectura por objeto.
4. Comprobar estado `active`.
5. Generar URL firmada corta.
6. Auditar acceso sensible.

No se devuelve una URL permanente.

### Revocación y limpieza

- revocar elimina autorización futura;
- no se sobreescriben contenidos activos;
- reemplazo se modela como nueva versión;
- cargas `requested` o `uploaded` abandonadas se eliminan por job idempotente;
- los metadatos quedan con resultado o se anonimizan según retención;
- el job de limpieza actúa por edad, estado y tenant;
- un retry no crea otro documento si la clave de idempotencia coincide.

## Decisiones pendientes

- proveedor de almacenamiento;
- tipos MIME definitivos;
- límite de tamaño;
- escaneo antivirus;
- cifrado adicional;
- retención y borrado;
- versionado;
- exportación segura.
