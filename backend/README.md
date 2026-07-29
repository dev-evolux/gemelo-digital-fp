# FRONTERA DEL BACKEND

Este directorio reserva la implementación del servicio de persistencia. La interfaz no debe escribir directamente en tablas ni asumir identificadores de base de datos: debe consumir un API versionado y enviar instantáneas completas.

El orden de implementación recomendado es `CENTER → REQUIREMENT → REQUIREMENT_VERSION`, seguido por `PROJECT → ASSET → ASSET_RELATION → LAYOUT_VERSION`. Una modificación genera una versión inmutable; publicar una versión sólo cambia el puntero vigente. Los documentos fuente se almacenarán fuera de Git y de la base de datos, conservando URI, hash SHA-256, tipo MIME y procedencia.

La primera API vertical debe cubrir:

```text
GET  /centers
POST /centers
GET  /centers/{centerId}/requirements/current
POST /requirements/{requirementId}/versions
GET  /projects/{projectId}/digital-twin
POST /projects/{projectId}/layouts/versions
POST /centers/{centerId}/source-documents
POST /centers/{centerId}/cad-imports
```

`source-documents` recibe el DWG o PDF original como `multipart/form-data`; `cad-imports` recibe el DXF o CSV y crea de forma transaccional una versión preliminar de componentes, coordenadas y conexiones. Ambos endpoints deben almacenar el binario en object storage, registrar URI, nombre original, tipo MIME, tamaño y SHA-256 en PostgreSQL, y devolver un identificador inmutable. El selector de archivos del prototipo conserva actualmente el nombre y metadatos en el JSON; la persistencia institucional del binario comienza cuando estos endpoints estén conectados.

Antes de generar el esquema ejecutable hay que resolver una decisión de despliegue: módulo dentro de `evolux-system-master` usando su PostgreSQL/Prisma, o servicio autónomo con su propia base. La estructura canónica en `data/digital-twins/` permite comenzar con cualquiera de las dos opciones sin reescribir el prototipo.

## IMPORTACIÓN CAD V2

La frontera CAD V2 conserva el CSV estructurado como ruta estable y añade un piloto DXF basado en `ezdxf`; ninguna de las dos vías requiere RealDWG ni un worker Autodesk. El adaptador de referencia se ejecuta con `.venv/bin/python cad/dxf_to_manifest.py archivo.dxf -o manifiesto.json`. El contrato está en `cad/openapi.yaml`, el manifiesto normalizado en `cad/schemas/` y la migración inicial en `cad/migrations/`. El servidor debe repetir las reglas de compatibilidad de prensas, impedir una segunda entrada de DriverBox y materializar una versión inmutable del modelo mediante control de concurrencia optimista. Los detalles operativos del piloto están en `../docs/piloto-autocad-dxf.md`.
