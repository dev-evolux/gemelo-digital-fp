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
```

Antes de generar el esquema ejecutable hay que resolver una decisión de despliegue: módulo dentro de `evolux-system-master` usando su PostgreSQL/Prisma, o servicio autónomo con su propia base. La estructura canónica en `data/digital-twins/` permite comenzar con cualquiera de las dos opciones sin reescribir el prototipo.
