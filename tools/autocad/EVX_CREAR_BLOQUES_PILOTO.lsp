;;; EVX_CREAR_BLOQUES_PILOTO.lsp
;;; Crea bloques INSERT sencillos para aprender y validar el flujo AutoCAD -> CSV.
;;; No usa ActiveX/COM y no modifica definiciones de bloque EVX ya existentes.

(defun evx-bloques:crear-capa (nombre color)
  (if (not (tblsearch "LAYER" nombre))
    (entmake
      (list
        '(0 . "LAYER")
        '(100 . "AcDbSymbolTableRecord")
        '(100 . "AcDbLayerTableRecord")
        (cons 2 nombre)
        '(70 . 0)
        (cons 62 color)
        '(6 . "Continuous")))))

(defun evx-bloques:linea (inicio fin)
  (entmake
    (list
      '(0 . "LINE")
      '(100 . "AcDbEntity")
      '(8 . "0")
      '(100 . "AcDbLine")
      (cons 10 inicio)
      (cons 11 fin))))

(defun evx-bloques:rectangulo (ancho alto)
  (evx-bloques:linea '(0.0 0.0 0.0) (list ancho 0.0 0.0))
  (evx-bloques:linea (list ancho 0.0 0.0) (list ancho alto 0.0))
  (evx-bloques:linea (list ancho alto 0.0) (list 0.0 alto 0.0))
  (evx-bloques:linea (list 0.0 alto 0.0) '(0.0 0.0 0.0)))

(defun evx-bloques:texto (punto altura contenido)
  (entmake
    (list
      '(0 . "TEXT")
      '(100 . "AcDbEntity")
      '(8 . "0")
      '(100 . "AcDbText")
      (cons 10 punto)
      (cons 40 altura)
      (cons 1 contenido)
      '(50 . 0.0)
      '(7 . "Standard"))))

(defun evx-bloques:circulo (centro radio color)
  (entmake
    (list '(0 . "CIRCLE") '(100 . "AcDbEntity") '(8 . "0") (cons 62 color)
          '(100 . "AcDbCircle") (cons 10 centro) (cons 40 radio))))

(defun evx-bloques:crear-arnes (tipo largo jaula lamparas / nombre item)
  (setq nombre (strcat "EVX_ARNES_" (vl-string-translate "-" "_" tipo)))
  (if (not (tblsearch "BLOCK" nombre))
    (progn
      (evx-bloques:iniciar-definicion nombre)
      (evx-bloques:rectangulo largo 2.5)
      (evx-bloques:texto (list 0.5 2.9 0.0) 1.2 (strcat "ARNES " tipo " · " jaula))
      (foreach item lamparas
        (evx-bloques:circulo (list (car item) 1.25 0.0) 0.65 (cadr item)))
      (evx-bloques:definir-atributo-invisible '(0.0 0.0 0.0) "ID_ARNES" "Identificador unico del arnes")
      (evx-bloques:definir-atributo-invisible '(0.0 0.0 0.0) "ID_JAULA" "Jaula asociada")
      (evx-bloques:cerrar-definicion))))

(defun evx-bloques:definir-atributo (punto altura etiqueta solicitud valor-defecto)
  (entmake
    (list
      '(0 . "ATTDEF")
      '(100 . "AcDbEntity")
      '(8 . "0")
      '(100 . "AcDbText")
      (cons 10 punto)
      (cons 40 altura)
      (cons 1 valor-defecto)
      '(50 . 0.0)
      '(41 . 1.0)
      '(51 . 0.0)
      '(7 . "Standard")
      '(71 . 0)
      '(72 . 0)
      (cons 11 punto)
      '(100 . "AcDbAttributeDefinition")
      '(280 . 0)
      (cons 3 solicitud)
      (cons 2 etiqueta)
      '(70 . 0)
      '(73 . 0)
      '(74 . 0)
      '(280 . 0))))

(defun evx-bloques:definir-atributo-invisible (punto etiqueta solicitud)
  (entmake
    (list
      '(0 . "ATTDEF") '(100 . "AcDbEntity") '(8 . "0") '(100 . "AcDbText")
      (cons 10 punto) '(40 . 1.0) '(1 . "") '(50 . 0.0) '(41 . 1.0) '(51 . 0.0)
      '(7 . "Standard") '(71 . 0) '(72 . 0) (cons 11 punto)
      '(100 . "AcDbAttributeDefinition") '(280 . 0) (cons 3 solicitud) (cons 2 etiqueta)
      '(70 . 1) '(73 . 0) '(74 . 0) '(280 . 0))))

(defun evx-bloques:iniciar-definicion (nombre)
  (entmake
    (list
      '(0 . "BLOCK")
      '(100 . "AcDbEntity")
      '(8 . "0")
      '(100 . "AcDbBlockBegin")
      (cons 2 nombre)
      '(70 . 0)
      '(10 0.0 0.0 0.0)
      (cons 3 nombre)
      '(1 . ""))))

(defun evx-bloques:cerrar-definicion ()
  (entmake
    (list
      '(0 . "ENDBLK")
      '(100 . "AcDbEntity")
      '(8 . "0")
      '(100 . "AcDbBlockEnd"))))

(defun evx-bloques:crear-definicion (nombre ancho alto etiqueta)
  (if (not (tblsearch "BLOCK" nombre))
    (progn
      (evx-bloques:iniciar-definicion nombre)
      (evx-bloques:rectangulo ancho alto)
      (evx-bloques:texto
        (list (* ancho 0.18) (* alto 0.36) 0.0)
        (* alto 0.28)
        etiqueta)
      (if (wcmatch nombre "*TDX*")
        (progn
          (evx-bloques:linea
            (list (* ancho 0.68) (* alto 0.30) 0.0)
            (list (* ancho 0.88) (* alto 0.50) 0.0))
          (evx-bloques:linea
            (list (* ancho 0.68) (* alto 0.70) 0.0)
            (list (* ancho 0.88) (* alto 0.50) 0.0))))
      (evx-bloques:cerrar-definicion))))

(defun evx-bloques:crear-definicion-jaula-numerada ()
  (if (not (tblsearch "BLOCK" "EVX_JAULA_NUMERADA_40X40"))
    (progn
      (evx-bloques:iniciar-definicion "EVX_JAULA_NUMERADA_40X40")
      (evx-bloques:rectangulo 40.0 40.0)
      (evx-bloques:texto '(2.0 35.0 0.0) 2.5 "JAULA")
      (evx-bloques:definir-atributo
        '(14.0 17.0 0.0)
        5.0
        "ID_JAULA"
        "Numero unico de jaula"
        "SIN_ID")
      (evx-bloques:cerrar-definicion))))

(defun evx-bloques:preparar ()
  (evx-bloques:crear-capa "EVX_JAULAS" 5)
  (evx-bloques:crear-capa "EVX_TP" 2)
  (evx-bloques:crear-capa "EVX_TDA" 3)
  (evx-bloques:crear-capa "EVX_TDX" 4)
  (evx-bloques:crear-capa "EVX_CAJAS_DRIVERS" 30)
  (evx-bloques:crear-capa "EVX_ARNESES" 6)
  (evx-bloques:crear-capa "EVX_CON_TP_TDX" 2)
  (evx-bloques:crear-capa "EVX_CON_TDX_TDX" 1)
  (evx-bloques:crear-capa "EVX_CON_TDX_TDA" 5)
  (evx-bloques:crear-capa "EVX_CON_TDX_DB" 30)
  (evx-bloques:crear-capa "EVX_CON_TDX_ESTIMADOR" 4)
  (evx-bloques:crear-definicion-jaula-numerada)
  (evx-bloques:crear-definicion "EVX_TP" 6.0 4.0 "TP")
  (evx-bloques:crear-definicion "EVX_TDA_JX4" 6.0 4.0 "TDA")
  (evx-bloques:crear-definicion "EVX_TDX_AX21" 6.0 4.0 "TDX")
  (evx-bloques:crear-definicion "EVX_CAJA_DRIVERS_JX2" 6.0 4.0 "DB")
  ;; Colores ACI: rojo=1, amarillo=2, azul=5, negro/blanco=7.
  (evx-bloques:crear-arnes "A-1" 30.0 "30x30" '((8.0 1) (22.0 7)))
  (evx-bloques:crear-arnes "A-2" 30.0 "30x30" '((15.0 7)))
  (evx-bloques:crear-arnes "B-1" 40.0 "40x40" '((12.0 2) (28.0 7)))
  (evx-bloques:crear-arnes "B-2" 40.0 "40x40" '((20.0 7)))
  (evx-bloques:crear-arnes "B-3" 40.0 "40x40" '((10.0 2) (20.0 1) (30.0 7)))
  (evx-bloques:crear-arnes "B-4" 40.0 "40x40" '((13.0 1) (27.0 7)))
  (evx-bloques:crear-arnes "C-1" 50.0 "50x50" '((12.5 5) (25.0 2) (37.5 1)))
  (evx-bloques:crear-arnes "C-2" 50.0 "50x50" '((16.5 2) (33.5 1))))

(defun evx-bloques:insertar (nombre capa punto escala)
  (entmakex
    (list
      '(0 . "INSERT")
      '(100 . "AcDbEntity")
      (cons 8 capa)
      '(100 . "AcDbBlockReference")
      (cons 2 nombre)
      (cons 10 punto)
      (cons 41 escala)
      (cons 42 escala)
      (cons 43 escala)
      '(50 . 0.0))))

(defun evx-bloques:insertar-atributo-invisible (capa punto escala etiqueta valor)
  (entmake
    (list
      '(0 . "ATTRIB") '(100 . "AcDbEntity") (cons 8 capa) '(100 . "AcDbText")
      (cons 10 punto) (cons 40 escala) (cons 1 valor) '(50 . 0.0) '(41 . 1.0) '(51 . 0.0)
      '(7 . "Standard") '(71 . 0) '(72 . 0) (cons 11 punto)
      '(100 . "AcDbAttribute") '(280 . 0) (cons 2 etiqueta) '(70 . 1) '(73 . 0) '(74 . 0) '(280 . 0))))

(defun evx-bloques:insertar-arnes (nombre punto escala id-arnes id-jaula)
  (entmake
    (list
      '(0 . "INSERT") '(100 . "AcDbEntity") '(8 . "EVX_ARNESES") '(100 . "AcDbBlockReference")
      '(66 . 1) (cons 2 nombre) (cons 10 punto) (cons 41 escala) (cons 42 escala) (cons 43 escala) '(50 . 0.0)))
  (evx-bloques:insertar-atributo-invisible "EVX_ARNESES" punto escala "ID_ARNES" id-arnes)
  (evx-bloques:insertar-atributo-invisible "EVX_ARNESES" punto escala "ID_JAULA" id-jaula)
  (entmake '((0 . "SEQEND") (100 . "AcDbEntity") (8 . "EVX_ARNESES") (100 . "AcDbSequenceEnd"))))

(defun evx-bloques:valor-atributo (entidad etiqueta / siguiente datos valor)
  (setq siguiente (entnext entidad) valor "")
  (while (and siguiente (/= (cdr (assoc 0 (setq datos (entget siguiente)))) "SEQEND"))
    (if (and (= (cdr (assoc 0 datos)) "ATTRIB") (= (strcase (cdr (assoc 2 datos))) (strcase etiqueta)))
      (setq valor (cdr (assoc 1 datos))))
    (setq siguiente (entnext siguiente)))
  valor)

(defun evx-bloques:insertar-jaula (punto escala id-jaula / punto-atributo)
  (setq punto-atributo
    (list
      (+ (car punto) (* 14.0 escala))
      (+ (cadr punto) (* 17.0 escala))
      (if (caddr punto) (caddr punto) 0.0)))
  (entmake
    (list
      '(0 . "INSERT")
      '(100 . "AcDbEntity")
      '(8 . "EVX_JAULAS")
      '(100 . "AcDbBlockReference")
      '(66 . 1)
      '(2 . "EVX_JAULA_NUMERADA_40X40")
      (cons 10 punto)
      (cons 41 escala)
      (cons 42 escala)
      (cons 43 escala)
      '(50 . 0.0)))
  (entmake
    (list
      '(0 . "ATTRIB")
      '(100 . "AcDbEntity")
      '(8 . "EVX_JAULAS")
      '(100 . "AcDbText")
      (cons 10 punto-atributo)
      (cons 40 (* 5.0 escala))
      (cons 1 id-jaula)
      '(50 . 0.0)
      '(41 . 1.0)
      '(51 . 0.0)
      '(7 . "Standard")
      '(71 . 0)
      '(72 . 0)
      (cons 11 punto-atributo)
      '(100 . "AcDbAttribute")
      '(280 . 0)
      '(2 . "ID_JAULA")
      '(70 . 0)
      '(73 . 0)
      '(74 . 0)
      '(280 . 0)))
  (entmake '((0 . "SEQEND") (100 . "AcDbEntity") (8 . "EVX_JAULAS") (100 . "AcDbSequenceEnd"))))

(defun evx-bloques:punto-relativo (base dx dy escala)
  (list
    (+ (car base) (* dx escala))
    (+ (cadr base) (* dy escala))
    (if (caddr base) (caddr base) 0.0)))

(defun c:EVXCREARPILOTO (/ origen escala)
  (evx-bloques:preparar)
  (setq origen (getpoint "\nEVX: selecciona la esquina inferior izquierda del piloto: "))
  (if origen
    (progn
      (setq escala (getreal "\nFactor de escala <1.0>: "))
      (if (not escala) (setq escala 1.0))
      (evx-bloques:insertar-jaula origen escala "101")
      (evx-bloques:insertar-jaula (evx-bloques:punto-relativo origen 45.0 0.0 escala) escala "102")
      (evx-bloques:insertar "EVX_TP" "EVX_TP" (evx-bloques:punto-relativo origen 2.0 34.0 escala) escala)
      (evx-bloques:insertar "EVX_TDA_JX4" "EVX_TDA" (evx-bloques:punto-relativo origen 10.0 34.0 escala) escala)
      (evx-bloques:insertar "EVX_TDX_AX21" "EVX_TDX" (evx-bloques:punto-relativo origen 18.0 34.0 escala) escala)
      (evx-bloques:insertar "EVX_CAJA_DRIVERS_JX2" "EVX_CAJAS_DRIVERS" (evx-bloques:punto-relativo origen 26.0 34.0 escala) escala)
      (evx-bloques:insertar "EVX_TDA_JX4" "EVX_TDA" (evx-bloques:punto-relativo origen 55.0 34.0 escala) escala)
      (evx-bloques:insertar "EVX_TDX_AX21" "EVX_TDX" (evx-bloques:punto-relativo origen 63.0 34.0 escala) escala)
      (evx-bloques:insertar "EVX_CAJA_DRIVERS_JX2" "EVX_CAJAS_DRIVERS" (evx-bloques:punto-relativo origen 71.0 34.0 escala) escala)
      (evx-bloques:insertar-arnes "EVX_ARNES_B_1" (evx-bloques:punto-relativo origen 0.0 12.05 escala) escala "ARN-101-01" "101")
      (evx-bloques:insertar-arnes "EVX_ARNES_B_4" (evx-bloques:punto-relativo origen 0.0 25.45 escala) escala "ARN-101-02" "101")
      (command "_.ZOOM" "_E")
      (princ "\nEVX: piloto creado con 2 jaulas, 7 componentes electricos y 2 arneses vinculados a la jaula 101.")
      (princ "\nEVX: ahora carga el exportador y ejecuta EVXEXPORTARCSVAUTO."))
    (princ "\nEVX: creación cancelada."))
  (princ))

(defun c:EVXINSERTAR (/ tipo punto escala nombre capa id-jaula)
  (evx-bloques:preparar)
  (initget "Jaula TP TDA TDX DB")
  (setq tipo (getkword "\nTipo de componente [Jaula/TP/TDA/TDX/DB]: "))
  (cond
    ((= tipo "Jaula") (setq nombre "EVX_JAULA_NUMERADA_40X40" capa "EVX_JAULAS"))
    ((= tipo "TP") (setq nombre "EVX_TP" capa "EVX_TP"))
    ((= tipo "TDA") (setq nombre "EVX_TDA_JX4" capa "EVX_TDA"))
    ((= tipo "TDX") (setq nombre "EVX_TDX_AX21" capa "EVX_TDX"))
    ((= tipo "DB") (setq nombre "EVX_CAJA_DRIVERS_JX2" capa "EVX_CAJAS_DRIVERS")))
  (if nombre
    (progn
      (setq punto (getpoint "\nPunto de inserción: "))
      (if punto
        (progn
          (setq escala (getreal "\nFactor de escala <1.0>: "))
          (if (not escala) (setq escala 1.0))
          (if (= tipo "Jaula")
            (progn
              (setq id-jaula (getstring T "\nNumero unico de jaula: "))
              (if (= id-jaula "") (setq id-jaula "SIN_ID"))
              (evx-bloques:insertar-jaula punto escala id-jaula))
            (evx-bloques:insertar nombre capa punto escala))
          (princ (strcat "\nEVX: bloque INSERT creado: " nombre))))))
  (princ))

(defun c:EVXINSERTARJAULA (/ punto escala id-jaula)
  (evx-bloques:preparar)
  (setq id-jaula (getstring T "\nNumero unico de jaula: "))
  (if (= id-jaula "") (setq id-jaula "SIN_ID"))
  (setq punto (getpoint "\nPunto de insercion: "))
  (if punto
    (progn
      (setq escala (getreal "\nFactor de escala <1.0>: "))
      (if (not escala) (setq escala 1.0))
      (evx-bloques:insertar-jaula punto escala id-jaula)
      (princ (strcat "\nEVX: jaula " id-jaula " insertada con atributo ID_JAULA."))))
  (princ))

(defun c:EVXINSERTARARNES (/ tipo punto escala nombre id-arnes id-jaula)
  (evx-bloques:preparar)
  (initget "A1 A2 B1 B2 B3 B4 C1 C2")
  (setq tipo (getkword "\nTipo de arnes [A1/A2/B1/B2/B3/B4/C1/C2]: "))
  (if tipo
    (progn
      (setq nombre (strcat "EVX_ARNES_" (substr tipo 1 1) "_" (substr tipo 2 1))
            punto (getpoint "\nPunto de insercion del arnes: "))
      (if punto
        (progn
          (setq escala (getreal "\nFactor de escala <1.0>: "))
          (if (not escala) (setq escala 1.0))
          (setq id-jaula (getstring T "\nID de jaula asociada: ")
                id-arnes (getstring T "\nID unico del arnes: "))
          (if (= id-jaula "") (setq id-jaula "SIN_ID"))
          (if (= id-arnes "") (setq id-arnes (strcat "ARN-" id-jaula "-" tipo)))
          (evx-bloques:insertar-arnes nombre punto escala id-arnes id-jaula)
          (princ (strcat "\nEVX: " nombre " insertado. Sus lamparas se derivaran automaticamente al importar el CSV."))))))
  (princ))

(defun c:EVXINSERTARARNESENJAULA (/ seleccion jaula datos nombre-jaula punto escala tipo nombre carril desplazamiento-y id-arnes)
  (evx-bloques:preparar)
  (setq seleccion (entsel "\nSelecciona el bloque de la jaula destino: "))
  (if seleccion
    (progn
      (setq jaula (car seleccion) datos (entget jaula) nombre-jaula (evx-bloques:valor-atributo jaula "ID_JAULA"))
      (if (or (/= (cdr (assoc 0 datos)) "INSERT") (= nombre-jaula ""))
        (princ "\nEVX: la seleccion no es una jaula EVX con ID_JAULA.")
        (progn
          (initget "A1 A2 B1 B2 B3 B4 C1 C2")
          (setq tipo (getkword "\nTipo de arnes [A1/A2/B1/B2/B3/B4/C1/C2]: "))
          (if tipo
            (progn
              (initget "Inferior Superior")
              (setq carril (getkword "\nCarril dentro de la jaula [Inferior/Superior] <Inferior>: "))
              (if (not carril) (setq carril "Inferior"))
              (setq punto (cdr (assoc 10 datos)) escala (cdr (assoc 41 datos)))
              (if (not escala) (setq escala 1.0))
              (setq desplazamiento-y (if (= carril "Superior") 25.45 12.05)
                    punto (evx-bloques:punto-relativo punto 0.0 desplazamiento-y escala)
                    nombre (strcat "EVX_ARNES_" (substr tipo 1 1) "_" (substr tipo 2 1))
                    id-arnes (getstring T "\nID unico del arnes: "))
              (if (= id-arnes "") (setq id-arnes (strcat "ARN-" nombre-jaula "-" tipo "-" (substr carril 1 1))))
              (evx-bloques:insertar-arnes nombre punto escala id-arnes nombre-jaula)
              (princ (strcat "\nEVX: arnes " id-arnes " alineado y vinculado a la jaula " nombre-jaula ".")))
            (princ "\nEVX: insercion de arnes cancelada."))))))
  (princ))

(defun evx-bloques:punto-insercion (entidad / datos)
  (setq datos (entget entidad))
  (if (= (cdr (assoc 0 datos)) "INSERT") (trans (cdr (assoc 10 datos)) entidad 0) nil))

(defun c:EVXCONECTAR (/ tipo capa origen destino punto-a punto-b capa-anterior)
  (evx-bloques:preparar)
  (initget "TP-TDX TDX-TDX TDX-TDA TDX-DB TDX-ESTIMADOR")
  (setq tipo (getkword "\nRelacion [TP-TDX/TDX-TDX/TDX-TDA/TDX-DB/TDX-ESTIMADOR]: "))
  (cond ((= tipo "TP-TDX") (setq capa "EVX_CON_TP_TDX"))
        ((= tipo "TDX-TDX") (setq capa "EVX_CON_TDX_TDX"))
        ((= tipo "TDX-TDA") (setq capa "EVX_CON_TDX_TDA"))
        ((= tipo "TDX-DB") (setq capa "EVX_CON_TDX_DB"))
        ((= tipo "TDX-ESTIMADOR") (setq capa "EVX_CON_TDX_ESTIMADOR")))
  (if capa
    (progn
      (setq origen (car (entsel "\nSelecciona bloque de origen: "))
            destino (car (entsel "\nSelecciona bloque de destino: "))
            punto-a (if origen (evx-bloques:punto-insercion origen) nil)
            punto-b (if destino (evx-bloques:punto-insercion destino) nil))
      (if (and punto-a punto-b)
        (progn
          (setq capa-anterior (getvar "CLAYER")) (setvar "CLAYER" capa)
          (entmake (list '(0 . "LINE") '(100 . "AcDbEntity") (cons 8 capa) '(100 . "AcDbLine") (cons 10 punto-a) (cons 11 punto-b)))
          (setvar "CLAYER" capa-anterior)
          (princ (strcat "\nEVX: conexion " tipo " creada y lista para exportacion.")))
        (princ "\nEVX: ambos objetos deben ser referencias INSERT."))))
  (princ))

(defun c:EVXEDITARIDJAULA (/ entidad siguiente datos nuevo encontrado)
  (setq entidad (car (entsel "\nSelecciona una jaula EVX numerada: ")))
  (if entidad
    (progn
      (setq nuevo (getstring T "\nNuevo numero de jaula: ")
            siguiente (entnext entidad)
            encontrado nil)
      (while (and siguiente (not encontrado))
        (setq datos (entget siguiente))
        (cond
          ((and (= (cdr (assoc 0 datos)) "ATTRIB")
                (= (strcase (cdr (assoc 2 datos))) "ID_JAULA"))
           (entmod (subst (cons 1 nuevo) (assoc 1 datos) datos))
           (entupd entidad)
           (setq encontrado T))
          ((= (cdr (assoc 0 datos)) "SEQEND") (setq siguiente nil))
          (T (setq siguiente (entnext siguiente)))))
      (if encontrado
        (princ (strcat "\nEVX: ID_JAULA actualizado a " nuevo "."))
        (princ "\nEVX: el bloque seleccionado no contiene el atributo ID_JAULA."))))
  (princ))

(princ "\nEVX bloques V2 listo. Usa EVXINSERTARARNES y EVXCONECTAR para completar el modelo.")
(princ)
