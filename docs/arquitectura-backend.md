# ARQUITECTURA PROPUESTA PARA CENTROS Y GEMELOS DIGITALES

La interfaz actual utiliza `localStorage` exclusivamente como adaptador de persistencia del piloto. La frontera estable debe ser un repositorio de requerimientos versionados: la aplicación entrega una instantánea JSON completa y el repositorio crea una versión inmutable. Así, la versión original y cada modificación posterior permanecen auditables y ningún cambio sobreescribe el estado aprobado.

```mermaid
erDiagram
  CENTER ||--o{ REQUIREMENT : contiene
  REQUIREMENT ||--o{ REQUIREMENT_VERSION : versiona
  CENTER ||--o{ PROJECT : ejecuta
  PROJECT ||--o{ ASSET : incorpora
  PROJECT ||--o{ ASSET_RELATION : vincula
  PROJECT ||--o{ LAYOUT_VERSION : representa
  REQUIREMENT_VERSION ||--o| PROJECT : origina
```

`CENTER` conserva la identidad estable del centro, cliente, geografía y estado de digitalización. `REQUIREMENT` representa el flujo lógico y mantiene un puntero a su versión vigente. `REQUIREMENT_VERSION` es inmutable y almacena el documento completo en `jsonb`, su número de versión, autor, fecha, motivo y hash SHA-256. `PROJECT` referencia exactamente la versión del requerimiento que le dio origen. `ASSET` guarda cada tablero, DriverBox, driver, lámpara y arnés mediante un UUID estable, modelo EVX, número de serie y estado de ciclo de vida. `ASSET_RELATION` contiene vínculos tipados y vigentes temporalmente, por ejemplo TDA–DriverBox, DriverBox–Driver, Driver–Lámpara y Arnés–Lámpara. `LAYOUT_VERSION` almacena posiciones, orientación, transformaciones de plantilla y montaje de prensas, manteniendo separadas las coordenadas físicas de las representativas.

La interfaz de instalación materializa estas dependencias en el orden `TABLEROS → DRIVERBOX → LÁMPARAS Y ARNESES → DRIVERS Y LÁMPARAS → LAYOUT → RESUMEN`. La vinculación driver–lámpara se registra antes de cualquier posición espacial y tiene cardinalidad activa uno-a-uno: un driver alimenta como máximo una lámpara y una lámpara sólo puede tener un driver vigente. Los pares backup se mantienen separados de la carga operacional regular, aunque utilizan el mismo tipo de relación. En base de datos esta exclusividad debe resolverse mediante índices únicos parciales sobre `ASSET_RELATION` para las relaciones vigentes de tipo `DRIVER_POWERS_LAMP`, no mediante el orden visual de las listas.

La API mínima propuesta es `GET /centers`, `POST /centers`, `GET /centers/{id}/requirements/current`, `POST /requirements/{id}/versions`, `GET /projects/{id}/digital-twin` y `POST /projects/{id}/layouts/versions`. La creación de una modificación debe ejecutarse en una transacción: bloquear la versión vigente, insertar la instantánea original si aún no existe, crear la nueva versión en estado `DRAFT` y registrar el evento en una tabla `AUDIT_EVENT`. La publicación posterior cambia solamente el puntero `current_version_id`; nunca actualiza el JSON de una versión existente.

Para la primera migración conviene usar PostgreSQL por sus restricciones relacionales y soporte `jsonb`. Los archivos PDF, DWG e imágenes de plantilla deben almacenarse en un servicio de objetos; la base de datos conserva URI, hash, tipo MIME y versión documental. El adaptador `localStorage` del prototipo replica esta semántica con la clave `evolux.requirementVersions`, por lo que puede reemplazarse por llamadas HTTP sin modificar las estructuras exportadas por la interfaz.

## REGLAS TÉCNICAS VERSIONADAS

`reglas-configuracion-evx.js` funciona como maestro técnico del piloto. Su versión `1.5.0` define dimensiones reales en centímetros, coordenadas con origen inferior izquierdo, diámetros físicos de prensas, perforaciones y reglas de caja por modelo. NW12 adopta el mismo diámetro de 33 mm que NW17; las tres posiciones principales del TP quedan centradas en `x = 10,67`, `18,10` y `24,55 cm`, evitando la interferencia geométrica entre prensas NW36 de 56 mm. Los patrones de 22 × 11,5 cm y 16 × 7 cm incorporan centrado vertical visual considerando el diámetro exterior de los componentes. La correspondencia vigente es `0205051 = AX2.2 con enchufe IP67`, con el patrón derivado del lado derecho, y `0205052 = AX2.3`, limitado a un único atractor de prensa en el costado izquierdo. El conjunto NW23 referencia la tuerca M25 EVX `0403161`, mientras NW36 referencia la tuerca M40 EVX `0403193`; cada tipo de prensa conserva en `evxIds` las piezas constituyentes exportables. El maestro también asigna un color de contorno a cada variante TDX. En producción esta estructura debe convertirse en las entidades `TECHNICAL_RULESET`, `ENCLOSURE_MODEL`, `MOUNTING_SLOT` y `COMPONENT_DIMENSION`; cada versión de requerimiento y layout debe conservar el identificador exacto del conjunto de reglas usado para generar y validar el resultado.

La validación eléctrica no compara la suma nominal de protecciones TDA contra el TP. Recorre las relaciones `TDA → DRIVERBOX → DRIVER → LÁMPARA`, suma exclusivamente la potencia de las lámparas efectivamente vinculadas a cada TDA y compara esa carga con la capacidad trifásica nominal de su protección. La carga total vinculada se contrasta con la capacidad del TP. Mientras no exista una ficha de potencia independiente para la lámpara, el piloto usa `center.lighting.powerPerLampW` del gemelo y, si falta, la potencia nominal del driver asociado; esta procedencia debe quedar registrada en el futuro modelo `ASSET_ELECTRICAL_RATING`.
