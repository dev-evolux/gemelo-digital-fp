# GUÍA OPERATIVA AUTOCAD → CSV → MODELO EVOLUX

**Versión del documento:** 1.1  
**Flujo compatible:** reconocimiento CAD asistido V2  
**Objetivo:** construir en AutoCAD un modelo preliminar estructurado del centro, exportarlo a CSV e incorporarlo al layout web sin depender de lectura directa de archivos DWG.

Esta guía es el manual de trabajo para el piloto. El principio central es sencillo: la geometría visible del DWG sirve de respaldo y contexto, pero la web reconoce únicamente entidades estructuradas. Cada componente debe ser una referencia de bloque `INSERT`; cada conexión preliminar debe ser una `LINE` o `LWPOLYLINE` ubicada en una capa semántica `EVX_CON_*`. AutoCAD conserva la autoridad sobre el dibujo y el exportador AutoLISP transforma esas entidades en un CSV estable y auditable.

```mermaid
flowchart LR
  A["DWG del centro"] --> B["Bloques INSERT EVX"]
  B --> C["Líneas en capas EVX_CON_*"]
  C --> D["EVXEXPORTARCSV"]
  D --> E["modelo_evx.csv"]
  E --> F["Importar CSV AutoCAD"]
  F --> G["Layout preliminar web"]
  G --> H["Ajuste manual y componentes"]
  H --> I["Resumen y grafo"]
```

## ARCHIVOS DEL PILOTO

Los dos archivos que se cargan en AutoCAD están versionados en el repositorio:

| Función | Archivo |
|---|---|
| Crear capas, bloques e insertar componentes | [`tools/autocad/EVX_CREAR_BLOQUES_PILOTO.lsp`](../tools/autocad/EVX_CREAR_BLOQUES_PILOTO.lsp) |
| Exportar bloques y conexiones a CSV | [`tools/autocad/EVX_EXPORTAR_COMPONENTES_CSV.lsp`](../tools/autocad/EVX_EXPORTAR_COMPONENTES_CSV.lsp) |
| CSV de referencia completamente poblado | [`data/cad/proyecto-demo-cad-v2.csv`](../data/cad/proyecto-demo-cad-v2.csv) |
| Plantilla vacía del contrato CSV | [`data/cad/plantilla-importacion-autocad.csv`](../data/cad/plantilla-importacion-autocad.csv) |

También pueden descargarse los dos archivos AutoLISP desde la interfaz, en **LAYOUT DEL CENTRO → RECONOCIMIENTO CAD ASISTIDO**, mediante los botones **DESCARGAR BLOQUES** y **DESCARGAR EXPORTADOR**.

## SECUENCIA RÁPIDA DE COMANDOS

| Orden | Comando | Resultado |
|---:|---|---|
| 1 | `APPLOAD` | Carga un archivo `.lsp`. Debe ejecutarse una vez para cada uno de los dos scripts. |
| 2 | `EVXCREARPILOTO` | Crea un ejemplo mínimo con dos jaulas y siete componentes eléctricos. Es útil para verificar la instalación. |
| 3 | `EVXINSERTARJAULA` | Inserta una jaula y solicita su número único. |
| 4 | `EVXINSERTARARNESENJAULA` | Selecciona una jaula e inserta un arnés alineado en su carril inferior o superior, con `ID_JAULA` incorporado. |
| 5 | `EVXINSERTARARNES` | Inserta libremente un arnés A-1, A-2, B-1, B-2, B-3, B-4, C-1 o C-2 y solicita la jaula asociada. |
| 6 | `EVXINSERTAR` | Inserta una jaula, TP, TDA, TDX o DriverBox genérico. |
| 7 | `EVXCONECTAR` | Une dos bloques y asigna automáticamente la capa semántica correcta. |
| 8 | `EVXEDITARIDJAULA` | Cambia el atributo `ID_JAULA` de una jaula ya insertada. |
| 9 | `EVXEXPORTARCSV` | Abre una ventana para escoger nombre y ubicación del CSV. |
| 10 | `EVXEXPORTARCSVAUTO` | Guarda directamente `modelo_evx.csv` junto al DWG, sin abrir una ventana. |

Los alias `EXPORTARCSV` y `EXPORTARCSVAUTO` ejecutan los dos últimos comandos. Para evitar confusiones en el piloto se recomienda usar siempre los nombres que comienzan por `EVX`.

## PREPARACIÓN DEL DIBUJO

Antes de insertar componentes, guarda el DWG en una carpeta conocida y confirma la unidad real del dibujo. Esta decisión debe coincidir después con **UNIDAD DEL DIBUJO** en la interfaz web. Si el DWG todavía no se ha guardado, `EVXEXPORTARCSVAUTO` puede utilizar la carpeta temporal de AutoCAD y el CSV será más difícil de localizar.

Trabaja en **espacio modelo**. El exportador ignora entidades ubicadas exclusivamente en presentaciones. No explotes los bloques EVX: una geometría formada por rectángulos, círculos y textos puede verse igual, pero deja de ser una entidad `INSERT` y no será reconocida como componente.

Para cargar las herramientas:

1. Ejecuta `APPLOAD`.
2. Selecciona `EVX_CREAR_BLOQUES_PILOTO.lsp` y confirma la carga.
3. Ejecuta nuevamente `APPLOAD`.
4. Selecciona `EVX_EXPORTAR_COMPONENTES_CSV.lsp` y confirma la carga.
5. Revisa la línea de comandos. Deben aparecer los mensajes `EVX bloques V2 listo` y `EVX V2 listo`.

Que no aparezca geometría después de `APPLOAD` es normal: el comando sólo registra las funciones. Ejecuta `EVXCREARPILOTO` si quieres verificar inmediatamente que los comandos quedaron disponibles.

## BLOQUES DISPONIBLES

Al ejecutar cualquier comando de creación, el script prepara las capas y definiciones que todavía no existan. No reemplaza una definición EVX ya presente en el DWG.

| Familia | Nombre de bloque | Capa | Observación |
|---|---|---|---|
| Jaula 40 × 40 | `EVX_JAULA_NUMERADA_40X40` | `EVX_JAULAS` | Contiene el atributo editable `ID_JAULA`. |
| TP | `EVX_TP` | `EVX_TP` | Símbolo preliminar genérico. |
| TDA | `EVX_TDA_JX4` | `EVX_TDA` | El creador piloto incluye JX4 como definición base. |
| TDX | `EVX_TDX_AX21` | `EVX_TDX` | El creador piloto incluye AX2.1 como definición base. |
| DriverBox | `EVX_CAJA_DRIVERS_JX2` | `EVX_CAJAS_DRIVERS` | La web lo normaliza como familia `DB`. |
| Arnés A-1 | `EVX_ARNES_A_1` | `EVX_ARNESES` | Jaula 30 × 30; rojo y negro. |
| Arnés A-2 | `EVX_ARNES_A_2` | `EVX_ARNESES` | Jaula 30 × 30; negro. |
| Arnés B-1 | `EVX_ARNES_B_1` | `EVX_ARNESES` | Jaula 40 × 40; amarillo y negro. |
| Arnés B-2 | `EVX_ARNES_B_2` | `EVX_ARNESES` | Jaula 40 × 40; negro. |
| Arnés B-3 | `EVX_ARNES_B_3` | `EVX_ARNESES` | Jaula 40 × 40; amarillo, rojo y negro. |
| Arnés B-4 | `EVX_ARNES_B_4` | `EVX_ARNESES` | Jaula 40 × 40; rojo y negro. |
| Arnés C-1 | `EVX_ARNES_C_1` | `EVX_ARNESES` | Jaula 50 × 50; azul, amarillo y rojo. |
| Arnés C-2 | `EVX_ARNES_C_2` | `EVX_ARNESES` | Jaula 50 × 50; amarillo y rojo. |

El tipo de arnés se obtiene del nombre del bloque. Los círculos dibujados en su interior son una representación de la composición, pero no se exportan como lámparas individuales. Al importar el CSV, la web deriva automáticamente las lámparas hijas desde el catálogo maestro y conserva su color y posición nominal.

El creador actual no genera todavía todas las variantes eléctricas ni el bloque de enchufe estimador. Para el piloto, una variante faltante puede agregarse en la web mediante los botones **TP**, **TDA**, **TDX** y **DRIVERBOX**, o modelarse en AutoCAD con una definición cuyo nombre respete el patrón `EVX_*`. El reconocedor ya admite, por ejemplo, `EVX_TDX_AX23` y `EVX_ENCHUFE_ESTIMADOR`, aunque esas definiciones no estén incluidas en el creador básico.

## NUMERACIÓN DE JAULAS

Todas las jaulas pueden compartir una sola definición de bloque. Lo que cambia en cada inserción es el atributo `ID_JAULA`; por ello la numeración distinta es plenamente compatible con el uso de bloques.

Usa `EVXINSERTARJAULA`, escribe el número o nombre único y selecciona su posición. Si necesitas corregirlo, ejecuta `EVXEDITARIDJAULA`, selecciona la jaula y escribe el nuevo valor. Evita `SIN_ID`, identificadores repetidos o textos que sólo estén dibujados fuera del bloque: la web usa `ID_JAULA` como identidad estable y emplea la posición para reconstruir la matriz de jaulas.

## ARNESES Y LÁMPARAS

La forma recomendada es `EVXINSERTARARNESENJAULA`: selecciona primero el bloque de la jaula, elige el tipo de arnés y luego el carril **INFERIOR** o **SUPERIOR**. El comando alinea el origen del arnés con el borde izquierdo de la jaula y guarda dos atributos invisibles: `ID_ARNES` e `ID_JAULA`. Para una colocación no estándar puedes usar `EVXINSERTARARNES`, que solicita esos mismos identificadores pero permite escoger libremente el punto de inserción.

La pertenencia arnés-jaula no es una conexión eléctrica y, por lo tanto, no debe dibujarse con `EVXCONECTAR` ni con una línea `EVX_CON_*`. La web resuelve esta relación primero mediante `ID_JAULA`; si el atributo falta en un archivo antiguo, emplea como respaldo la superposición geométrica del punto de inserción con la jaula más próxima. La relación geométrica esperada es:

| Familia de jaula | Tipos permitidos | Composición derivada |
|---|---|---|
| 30 × 30 | A-1, A-2 | A-1: rojo 8 m y negro 22 m. A-2: negro 15 m. |
| 40 × 40 | B-1, B-2, B-3, B-4 | B-1: amarillo 12 m y negro 28 m. B-2: negro 20 m. B-3: amarillo 10 m, rojo 20 m y negro 30 m. B-4: rojo 13 m y negro 27 m. |
| 50 × 50 | C-1, C-2 | C-1: azul 12,5 m, amarillo 25 m y rojo 37,5 m. C-2: amarillo 16,5 m y rojo 33,5 m. |

En esta etapa no es necesario asignar números de serie. El objetivo del CAD preliminar es identificar familia, cantidad, ubicación y conexiones gruesas. Las series se vinculan posteriormente en el flujo de datos de instalación.

## CONEXIONES PRELIMINARES

La forma recomendada de dibujar una conexión es `EVXCONECTAR`. El comando pide el tipo de relación y luego los dos bloques; crea una línea entre sus puntos de inserción y la deposita en la capa correcta. Esto reduce los errores de proximidad al importar.

```mermaid
flowchart LR
  TP["TP"] -- "NW36 o NW23" --> TDX1["TDX"]
  TDX1 -- "NW36 o NW23" --> TDX2["TDX"]
  TDX2 -- "NW36 o NW17" --> TDA["TDA"]
  TDX2 -- "NW17 · una entrada por DB" --> DB["DRIVERBOX"]
  TDX2 -- "NW12" --> EST["ENCHUFE ESTIMADOR"]
```

| Relación solicitada en `EVXCONECTAR` | Capa resultante | Prensas compatibles |
|---|---|---|
| `TP-TDX` | `EVX_CON_TP_TDX` | NW36 o NW23 |
| `TDX-TDX` | `EVX_CON_TDX_TDX` | NW36 o NW23 |
| `TDX-TDA` | `EVX_CON_TDX_TDA` | NW36 o NW17 |
| `TDX-DB` | `EVX_CON_TDX_DB` | NW17 |
| `TDX-ESTIMADOR` | `EVX_CON_TDX_ESTIMADOR` | NW12 |

Cada DriverBox admite exactamente una entrada eléctrica. Un TDX puede alimentar DriverBox distintos mediante prensas NW17 diferentes, pero no deben dibujarse dos entradas hacia el mismo DriverBox. TriShot no se conecta a otro componente: representa una salida hacia barra de tierra y queda excluida del grafo eléctrico.

Si prefieres dibujar la línea manualmente, utiliza `LINE` o una polilínea ligera `LWPOLYLINE`, selecciona exactamente la capa `EVX_CON_*` correspondiente y lleva ambos extremos a los puntos de inserción de los bloques. El importador asocia cada extremo con el componente más cercano. Su tolerancia actual equivale al 3,5 % de la diagonal del conjunto de entidades, por lo que una línea visualmente próxima puede asociarse al bloque incorrecto si hay varios componentes agrupados.

## EXPORTACIÓN DEL CSV

Para escoger manualmente la ubicación, ejecuta `EVXEXPORTARCSV`. AutoCAD abrirá el diálogo **Guardar modelo EVX**. Para una exportación rápida, ejecuta `EVXEXPORTARCSVAUTO`; no aparecerá ninguna ventana y el archivo se guardará con el nombre `modelo_evx.csv` en la misma carpeta del DWG.

Al terminar, la línea de comandos informa:

```text
EVX 2/3: N componente(s), M conexión(es).
EVX 3/3: archivo guardado en /ruta/modelo_evx.csv
```

El CSV contiene dos clases de fila. `COMPONENTE` representa una referencia `INSERT` con nombre, capa, posición WCS, rotación y atributos disponibles. `CONEXION` representa una línea válida con capa semántica y coordenadas de sus extremos. El separador es punto y coma y las coordenadas se escriben con punto decimal.

## IMPORTACIÓN EN LA WEB

En **DATOS DEL CENTRO → DOCUMENTOS Y MODELO CAD**, adjunta primero el DWG o PDF como **RESPALDO DEL PROYECTO**, selecciona la unidad real del dibujo y adjunta `modelo_evx.csv` como **MODELO ESTRUCTURADO**. También puedes importar el CSV desde **LAYOUT DEL CENTRO → RECONOCIMIENTO CAD ASISTIDO → IMPORTAR CSV AUTOCAD**.

La importación actual crea automáticamente un modelo preliminar nuevo: reemplaza el inventario espacial que estuviera cargado, reconstruye la cantidad y distribución de jaulas a partir de sus coordenadas, incorpora los componentes y propone las conexiones. No concatena el CSV con el gemelo Stokes ni con una configuración anterior. Por este motivo conviene exportar un CSV completo en cada iteración.

La proyección del plano usa los puntos de inserción de las jaulas como anclas entre AutoCAD y el SVG. A partir de esas anclas transforma todos los componentes con una misma referencia espacial, invierte el eje vertical para la pantalla y conserva la posición relativa del CAD. En los arneses, el punto `INSERT` corresponde a su esquina inferior izquierda; la web suma el desplazamiento local de media longitud y media altura para representar su centro geométrico. El encuadre superior se calcula según los componentes que realmente estén sobre las jaulas, evitando el gran margen fijo de versiones anteriores. El importador no separa ni reordena automáticamente símbolos superpuestos: si dos elementos eléctricos comparten coordenadas, seguirán compartiéndolas hasta que se corrijan en AutoCAD o se muevan manualmente en la web.

Después de importar, verifica el estado **CSV AUTOCAD ENLAZADO**, abre **ADVERTENCIAS TÉCNICAS** si existe y revisa el layout. Los cuatro botones **TP**, **TDA**, **TDX** y **DRIVERBOX** agregan una instancia manual cuando AutoCAD no reconoció un componente. En el layout puedes mover símbolos, corregir conexiones y luego pasar a **COMPONENTES** para marcar individualmente **SOLICITAR FABRICACIÓN EVOLUX**. La pestaña **RESUMEN** concentra el inventario y el grafo resultante.

## CONTROL DE CALIDAD ANTES DE IMPORTAR

| Control | Criterio de aceptación |
|---|---|
| Espacio | Todos los componentes y conexiones relevantes están en espacio modelo. |
| Estructura | Cada componente es un `INSERT`; ningún bloque EVX fue explotado. |
| Identidad de jaula | Cada jaula tiene un `ID_JAULA` único y no vacío. |
| Asociación de arnés | Cada arnés tiene `ID_ARNES` e `ID_JAULA`; su origen coincide con el borde izquierdo de la jaula. |
| Nombres | Los bloques siguen los patrones `EVX_JAULA_*`, `EVX_TP*`, `EVX_TDA*`, `EVX_TDX*`, `EVX_CAJA_DRIVERS*` o `EVX_ARNES_*`. |
| Capas de conexión | Cada línea está en una capa `EVX_CON_*` admitida. |
| Extremos | Las líneas comienzan y terminan en el punto de inserción del bloque. |
| DriverBox | Cada DriverBox tiene como máximo una conexión de entrada. |
| Escala | La unidad elegida en la web coincide con la unidad utilizada en AutoCAD. |
| Exportación | AutoCAD informa una cantidad de componentes y conexiones coherente con el dibujo. |
| Archivo | Se conserva el DWG/PDF fuente y el CSV de la misma revisión. |

## DIAGNÓSTICO RÁPIDO

| Síntoma | Causa más probable | Acción |
|---|---|---|
| `APPLOAD` termina y no aparece nada | Cargar un LSP no ejecuta sus comandos. | Ejecuta `EVXCREARPILOTO`, `EVXINSERTARJAULA` o el comando que corresponda. |
| AutoCAD no reconoce `EVX...` | El LSP no quedó cargado o fue bloqueado por seguridad. | Repite `APPLOAD`, confirma el mensaje de carga y usa una ubicación confiable para los scripts. |
| `EVXEXPORTARCSVAUTO` no muestra dónde guardar | Es el comportamiento esperado del modo automático. | Busca `modelo_evx.csv` junto al DWG o usa `EVXEXPORTARCSV` para elegir destino. |
| El CSV tiene cero componentes | La geometría está explotada, fuera de espacio modelo o no respeta nombre/capa reconocible. | Convierte cada activo en bloque `INSERT`, muévelo a espacio modelo y usa una capa `EVX_*`. |
| El CSV no contiene conexiones | Las líneas no están en `EVX_CON_*` o son otro tipo de entidad. | Usa `EVXCONECTAR`, `LINE` o `LWPOLYLINE` y la capa semántica exacta. |
| Las conexiones llegan al bloque equivocado | El extremo quedó lejos del punto de inserción o hay bloques muy próximos. | Redibuja mediante `EVXCONECTAR` y separa los puntos de inserción. |
| Los componentes aparecen amontonados en la web | Comparten coordenadas, la unidad no coincide o fueron insertados en un mismo punto. | Revisa `POSICION_X`, `POSICION_Y`, la unidad seleccionada y la distribución en AutoCAD. |
| Una jaula aparece sin nombre correcto | Falta o se repite `ID_JAULA`. | Ejecuta `EVXEDITARIDJAULA` y vuelve a exportar todo el CSV. |
| Un arnés no genera lámparas | Su nombre no codifica un tipo válido. | Usa `EVXINSERTARARNES` o renombra la definición como `EVX_ARNES_A_1` a `EVX_ARNES_C_2`. |
| Un arnés queda desplazado o asociado a otra jaula | Fue insertado libremente, sin `ID_JAULA`, o su origen no coincide con la jaula. | Usa `EVXINSERTARARNESENJAULA`, selecciona la jaula y vuelve a exportar el CSV completo. |
| El layout anterior sigue visible | Se está viendo una pestaña o archivo HTML antiguo, o no se completó la nueva importación. | Abre la versión canónica, recarga y confirma el estado **CSV AUTOCAD ENLAZADO** con el nombre correcto. |

## QUÉ SE ALMACENA HOY Y QUÉ REQUIERE BACKEND

El prototipo local procesa el CSV en el navegador y permite revisar el resultado, pero el selector de DWG/PDF sólo conserva el nombre durante la sesión de la página. Cerrar o recargar el archivo HTML no constituye almacenamiento documental persistente. Para operación real, el backend debe guardar el DWG/PDF y el CSV originales en almacenamiento de objetos; registrar hash SHA-256, proyecto, usuario, fecha, unidad y versión de reglas; validar nuevamente el CSV en servidor; y materializar cada importación como una versión independiente del modelo.

El contrato técnico propuesto está documentado en [`docs/reconocimiento-cad-v2.md`](reconocimiento-cad-v2.md) y en `backend/cad/`. La separación es deliberada: el trabajo del piloto puede continuar con AutoCAD, CSV y ajuste web, mientras la persistencia, auditoría y publicación versionada se implementan sin cambiar el convenio de bloques ni capas.

## RECETA RECOMENDADA PARA EL PRIMER PILOTO REAL

Primero ejecuta `EVXCREARPILOTO` en un DWG de prueba, exporta con `EVXEXPORTARCSV` e importa el resultado en la web. Cuando ese ciclo funcione, abre una copia del layout real, carga los mismos scripts e inserta solamente tres jaulas representativas, un TP, dos TDX, un TDA, dos DriverBox y los arneses correspondientes. Conecta mediante `EVXCONECTAR`, exporta e inspecciona el grafo. Sólo después de validar conteos, posiciones y sentido de las conexiones conviene extender el procedimiento al centro completo. Esta progresión permite distinguir errores de convención CAD de problemas propios de un plano extenso.
