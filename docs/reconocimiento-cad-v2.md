# RECONOCIMIENTO CAD ASISTIDO · V2 CSV + PILOTO DXF

La vía CSV descrita a continuación permanece como contrato operativo estable. El piloto DXF añade extracción directa de `INSERT`, atributos y trazados sin sustituir todavía ese contrato. Su procedimiento, restricciones y criterios de decisión están documentados en `piloto-autocad-dxf.md`; ambos formatos convergen en el mismo `cad-manifest 2.0.0` y en el mismo motor de reconocimiento.

La V2 no interpreta archivos DWG en el servidor. AutoCAD permanece como autoridad para leer el dibujo y el complemento AutoLISP exporta un CSV estructurado con dos tipos de registro: `COMPONENTE`, proveniente de un bloque `INSERT`, y `CONEXION`, proveniente de una línea o polilínea situada en una capa `EVX_CON_*`. La alternativa aceptada es dibujar componentes y conexiones manualmente en la interfaz web.

```mermaid
flowchart LR
  A["DWG en AutoCAD"] --> B["Bloques INSERT y capas EVX"]
  B --> C["EVXEXPORTARCSV"]
  C --> D["CSV de componentes y conexiones"]
  D --> E["Importador y clasificador web"]
  E --> F["Revisión humana"]
  F --> G["Versión del modelo del centro"]
```

## ALCANCE IMPLEMENTADO

`domain/cad/cad-recognition.js` reconoce `JAULA`, `TP`, `TDA`, `TDX`, `DRIVERBOX`, `ARNÉS` y `ENCHUFE ESTIMADOR`. La identidad se obtiene de atributos, nombre de bloque y capa, y cada candidato conserva confianza, evidencia, entidad fuente, coordenadas y estado de revisión. Los bloques de arnés `EVX_ARNES_A_1` a `EVX_ARNES_C_2` se expanden según el catálogo maestro: el modelo crea las lámparas hijas, con color, largo y posición nominal, aunque todavía no exista un número de serie.

Las líneas se reconocen sólo en capas controladas. `EVX_CON_TP_TDX` y `EVX_CON_TDX_TDX` admiten NW36 o NW23; `EVX_CON_TDX_TDA` admite NW36 o NW17; `EVX_CON_TDX_DB` exige NW17; `EVX_CON_TDX_ESTIMADOR` exige NW12. Los extremos se concilian con el bloque más cercano. Al importar el CSV, el modelo intenta asignar automáticamente una instancia de prensa libre en cada extremo. La conexión queda pendiente de revisión si no existe un par compatible. Cada DriverBox admite exactamente una entrada. TriShot nunca participa en una arista porque su función es exclusivamente la barra de tierra.

La interfaz incorpora los candidatos automáticamente como componentes preliminares, sin exigir número de serie y con procedencia `DETECTADO`. También permite crear componentes `MANUAL`, moverlos, conectarlos y marcar individualmente `SOLICITAR FABRICACIÓN EVOLUX`. Las advertencias de baja confianza o conexiones no materializadas se conservan en un panel desplegable. El grafo sincronizado muestra los vecinos de primer grado y la prensa concreta utilizada en cada extremo.

## REQUERIMIENTOS DEL BACKEND

La aproximación CSV elimina la dependencia de Autodesk Platform Services, RealDWG y workers CAD. El backend sí necesita persistir el archivo CSV original como documento inmutable con SHA-256, usuario, fecha, unidad declarada y proyecto; ejecutar validación de tamaño, codificación y esquema; y almacenar cada importación como una versión independiente. El CSV no debe sobrescribir directamente el gemelo vigente.

El dominio mínimo requiere `CENTER`, `PROJECT`, `MODEL_VERSION`, `COMPONENT`, `COMPONENT_SOURCE`, `PRESS_INSTANCE`, `CONNECTION`, `CONNECTION_ENDPOINT`, `IMPORT_JOB`, `IMPORT_CANDIDATE`, `CANDIDATE_DECISION` y `AUDIT_EVENT`. `COMPONENT_SOURCE` distingue `CSV_AUTOCAD`, `MANUAL_WEB` y futuras fuentes. `CONNECTION_ENDPOINT` referencia obligatoriamente el componente y, cuando la relación es física, la instancia de prensa. Debe existir una restricción única sobre la prensa ocupada y una restricción adicional que limite a uno los extremos de entrada de cada DriverBox.

La operación de importación puede ser sincrónica para archivos pequeños, pero conviene modelarla como trabajo idempotente. `POST /projects/{id}/cad-imports` recibe CSV y unidad, calcula el hash y devuelve una importación; repetir el mismo hash y versión de reglas devuelve el mismo resultado. `GET /cad-imports/{id}` entrega candidatos y conexiones propuestas. `PUT /cad-candidates/{id}/decision` registra aprobación, rechazo o corrección. `POST /projects/{id}/model-versions/from-cad` materializa todos los candidatos aceptados en una transacción usando control de concurrencia optimista (`expectedCurrentVersion`), y responde 409 si cambió la versión vigente.

La validación del servidor debe repetir las reglas del cliente; nunca debe confiar en la asignación de prensa enviada por el navegador. Antes de guardar una arista debe verificar familias permitidas, igualdad del tipo de prensa en ambos extremos, disponibilidad de ambas instancias, entrada única de DriverBox y exclusión de TriShot. Debe conservar la confianza y la entidad CAD fuente, pero la decisión humana es un evento separado y auditable.

Para integrar el maestro del repositorio, las tablas maestras deben versionar `harnessCatalog`, `pressTypes`, `connectionRules` y `defaultPresses` del archivo `domain/configuration/reglas-configuracion-evx.js`. Una versión del gemelo referencia una versión concreta del maestro; de este modo, cambiar una regla futura no reinterpreta silenciosamente proyectos históricos.

## CONTRATO DE DATOS Y SEGURIDAD

El CSV usa punto y coma, nombres en español y coordenadas WCS. El backend debe rechazar fórmulas de hoja de cálculo en campos de texto, normalizar encabezados, limitar filas y longitud de valores, y no ejecutar contenido. Los originales se almacenan fuera de Git y la base sólo conserva URI, hash y metadatos. La autorización mínima distingue `MODEL_IMPORT`, `MODEL_REVIEW`, `MODEL_EDIT` y `MODEL_PUBLISH`.

Las métricas útiles son tasa de bloques recuperados, clasificación correcta por familia, conexiones cuyos dos extremos se resolvieron dentro de tolerancia, conexiones que obtuvieron prensa automáticamente, correcciones humanas por plano y tiempo hasta publicación. Estas métricas permiten decidir con evidencia si alguna vez conviene incorporar un extractor DWG nativo.
