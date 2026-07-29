# PILOTO DE IMPORTACIÓN DXF EVOLUX

## Objetivo y alcance

Este piloto comprueba una cadena acotada: AutoCAD produce un **DXF ASCII** con bloques maestros EVOLUX y líneas en capas normalizadas; el extractor convierte esas entidades al manifiesto `cad-manifest 2.0.0`; el motor existente clasifica jaulas, TP, TDA, TDX, cajas de drivers y AS, y propone conexiones preliminares. El DXF original se conserva como documento fuente y el manifiesto JSON constituye la representación auditable que luego debería persistir el backend.

La versión piloto no intenta interpretar cualquier dibujo histórico. Su contrato exige bloques `INSERT`, atributos EVOLUX y capas de conexión conocidas. Tampoco procesa todavía XREF, bloques dinámicos, objetos proxy, cotas, sombreados ni geometría 3D. En la interfaz local se admite DXF ASCII; el adaptador Python del backend admite DXF que `ezdxf` pueda leer y es la referencia para producción.

## Preparación local

Desde Terminal, ejecuta:

```bash
cd /Users/marcelo/EVOLUX/ELECTRICAL/gemelo-digital-fp
python3 -m venv .venv
.venv/bin/pip install -r backend/cad/requirements.txt
.venv/bin/python scripts/generate-dxf-pilot.py
.venv/bin/python backend/cad/dxf_to_manifest.py \
  data/cad/piloto-dos-jaulas-evx.dxf \
  -o data/cad/piloto-dos-jaulas-evx.manifest.json
npm test
```

El generador produce dos jaulas, dos AS asociados a la jaula 101, un TP, un TDX, un TDA, una caja de drivers y cuatro trazados. El JSON permite revisar exactamente lo extraído sin depender de la visualización del navegador.

## Preparación del dibujo en AutoCAD

1. Descarga desde la interfaz **BLOQUES** o carga `tools/autocad/EVX_CREAR_BLOQUES_PILOTO.lsp` mediante `APPLOAD`.
2. Inserta únicamente referencias de bloque; no explotes los bloques. Conserva su punto de inserción y edita atributos con `EATTEDIT` o `ATTEDIT`.
3. Usa un identificador distinto en `ID_JAULA` para cada jaula. Para asociar un AS, completa `ID_JAULA` con el mismo valor y sitúa el bloque dentro de la jaula. La superposición geométrica funciona como verificación secundaria, no como reemplazo del identificador.
4. Dibuja conexiones con `LINE` o `LWPOLYLINE`. Los extremos deben tocar o quedar muy cerca de los puntos de inserción de los componentes.
5. Guarda una copia con `SAVEAS` en **AutoCAD 2013 DXF** o posterior y, para la lectura directa del navegador, selecciona codificación ASCII. Mantén el DWG como respaldo maestro.

Los nombres de capa reconocidos en este piloto son:

| Capa | Relación inferida | Prensas admitidas |
|---|---|---|
| `EVX_CON_TP_TDX` | Alimentación TP–TDX | NW36 o NW23 |
| `EVX_CON_TDX_TDX` | Paso TDX–TDX | NW36 o NW23 |
| `EVX_CON_TDX_TDA` | Derivación TDX–TDA | NW36 o NW17 |
| `EVX_CON_TDX_DB` | TDX–caja de drivers | NW17 |
| `EVX_CON_DB_AS` | Caja de drivers–AS | Sin prensa de tablero; vínculo lógico |
| `EVX_CON_TDX_ESTIMADOR` | TDX–enchufe estimador | NW12 |

## Prueba en la interfaz

Abre `/Users/marcelo/EVOLUX/ELECTRICAL/formulario-requerimiento.html`, crea o selecciona un centro y entra a **Layout**. En datos del centro puedes adjuntar el DWG o PDF como respaldo. En **Reconocimiento CAD asistido**, pulsa **Importar DXF o CSV** y selecciona `data/cad/piloto-dos-jaulas-evx.dxf`. La cabecera debe indicar **DXF AutoCAD enlazado**. El inventario esperado es de ocho entidades reconocidas: dos jaulas y seis componentes —dos AS y cuatro equipos eléctricos—, además de cuatro conexiones candidatas.

La validación correcta no consiste solamente en que los símbolos aparezcan. Comprueba que ambas jaulas conserven sus identificadores 101 y 102, que los dos AS indiquen `ID_JAULA=101`, que el orden relativo de los equipos sea igual al CAD y que las cuatro conexiones usen la relación correspondiente a su capa. Después modifica una posición en la web, cambia de pestaña y vuelve al layout para verificar que la memoria de edición se mantiene.

## Arquitectura propuesta para backend

El backend productivo debe almacenar el archivo fuente de manera inmutable, calcular `sha256`, ejecutar el extractor en un worker aislado, validar el manifiesto contra `backend/cad/schemas/cad-manifest.schema.json`, versionar el conjunto de reglas y persistir candidatos, decisiones y geometría por separado. La secuencia objetivo es:

```text
DWG maestro ── SAVEAS ──> DXF
                         │
                         ▼
                almacenamiento de objetos
                         │ hash / versión
                         ▼
                worker DXF con ezdxf
                         │ cad-manifest 2.0.0
                         ▼
                reconocimiento EVOLUX
                         │ candidatos + advertencias
                         ▼
                revisión y ajuste web
                         │
                         ▼
                versión del gemelo digital
```

La API debe aceptar el DXF, devolver un `jobId`, exponer estado y errores estructurados, y conservar tanto el resultado automático como cada corrección manual. El extractor Python incluido es una implementación de referencia síncrona; todavía no es un servicio HTTP ni reemplaza la cola de trabajos, el almacenamiento y la persistencia descritos en `docs/reconocimiento-cad-v2.md`.

## Por qué DXF requiere más desarrollo que CSV

El CSV actual se genera dentro de AutoCAD, donde ya están resueltos el modelo espacial, las transformaciones de los bloques y el acceso a atributos. Por eso el navegador recibe filas planas y previsibles. Con DXF, esa normalización pasa a ser responsabilidad del backend. El extractor debe interpretar distintas versiones y codificaciones; transformar coordenadas OCS, UCS y WCS; expandir `INSERT`, `MINSERT` y bloques anidados; aplicar rotación y escalas no uniformes; resolver atributos `ATTDEF/ATTRIB`; definir unidades cuando `$INSUNITS` falta; decidir cómo tratar XREF y objetos proxy; reconstruir polilíneas; y evitar que textos o atributos alteren el centro geométrico del componente.

La parte costosa no es reconocer el nombre `EVX_TDA_JX4`, sino garantizar que dos archivos provenientes de equipos y plantillas distintas generen el mismo modelo normalizado, con errores trazables y sin ejecutar contenido no confiable. En un piloto estructurado esto cabe en pocos días porque restringimos la entrada. Para un servicio productivo razonable se necesita además un corpus de DXF reales, pruebas de regresión por versión de AutoCAD, límites de tamaño y tiempo, observabilidad, almacenamiento versionado y una política explícita para entidades no soportadas. Esa diferencia explica la estimación superior frente a CSV.

## Criterio de decisión después del piloto

Conviene avanzar con DXF si, en una muestra de al menos cinco layouts reales, se reconoce correctamente más del 95 % de los bloques maestros, el error posicional se mantiene bajo la tolerancia acordada y las correcciones manuales disminuyen de forma material. Si los planos contienen muchos bloques explotados, XREF heterogéneas o nomenclaturas no controladas, CSV seguirá siendo el contrato operativo más confiable y DXF podrá mantenerse como importador asistido, no como fuente exclusiva.
