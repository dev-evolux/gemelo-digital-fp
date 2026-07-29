# PILOTO AUTOCAD → CSV → MODELO EVOLUX

Carga `tools/autocad/EVX_CREAR_BLOQUES_PILOTO.lsp` con `APPLOAD`. `EVXINSERTARJAULA` inserta una jaula con identificador individual; `EVXINSERTARARNES` ofrece A‑1, A‑2, B‑1, B‑2, B‑3, B‑4, C‑1 y C‑2; `EVXINSERTAR` mantiene TP, TDA, TDX y DriverBox; `EVXCONECTAR` dibuja una línea entre los puntos de inserción de dos bloques en la capa semántica elegida. Los bloques de arnés contienen círculos sólo como representación; la web deriva las lámparas desde el catálogo maestro.

Después carga `tools/autocad/EVX_EXPORTAR_COMPONENTES_CSV.lsp` y ejecuta `EVXEXPORTARCSV` para elegir destino o `EVXEXPORTARCSVAUTO` para guardar `modelo_evx.csv` junto al DWG. La salida incluye componentes `INSERT` y conexiones `LINE`/`LWPOLYLINE` de capas `EVX_CON_*`. AutoCAD informa por separado ambas cantidades.

En la web abre el centro, selecciona la unidad real y adjunta el CSV en `DOCUMENTOS Y MODELO CAD`, o impórtalo desde `LAYOUT DEL CENTRO → RECONOCIMIENTO CAD ASISTIDO`. La importación reemplaza el modelo preliminar anterior, crea los componentes detectados y materializa las líneas cuyos extremos y prensas son compatibles. Las observaciones quedan agrupadas en `ADVERTENCIAS TÉCNICAS`; el layout y el grafo permiten ajustar e inspeccionar el resultado.

`CARGAR PROYECTO DEMO` ejecuta ese mismo parser con un caso autocontenido: tres jaulas, tres arneses, TP, TDX AX2.1, TDA, TDX AX2.3, dos DriverBox y enchufe estimador. Sus seis conexiones consumen dos NW36 en el TDA, dos NW17 distintas para los DriverBox y una NW12 para el estimador. `DESCARGAR CSV DEMO` entrega el mismo archivo; su copia versionada está en `data/cad/proyecto-demo-cad-v2.csv`.

Si el dibujo no cumple la convención, usa los botones `TP`, `TDA`, `TDX` y `DRIVERBOX` para crear componentes manuales y conecta con el mouse. No se admite DWG directo ni se promete reconocer geometría explotada. Si el CSV queda vacío, confirma que los objetos son referencias `INSERT`, que están en espacio modelo y que sus nombres o capas comienzan por `EVX_`. Si faltan conexiones, confirma que son `LINE` o `LWPOLYLINE` y que la capa empieza por `EVX_CON_`.
