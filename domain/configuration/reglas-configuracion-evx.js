/*
 * MAESTRO DE REGLAS EVX
 * Fuente única para geometría de cajas, posiciones inferiores y representación
 * de prensas. Las coordenadas usan centímetros y origen (0,0) abajo a la izquierda.
 */
window.EVOLUX_CONFIGURATION_RULES = Object.freeze({
  schemaVersion: "2.0.0",
  coordinateSystem: {unit:"cm",origin:"BOTTOM_LEFT",x:"RIGHT",y:"UP"},
  evxHighlightedItems: {
    "0403191":"WISKA BRACECONDUIT BCA-S-23-BG",
    "0403192":"WISKA BRACECONDUIT BCA-S-36-BG",
    "0403187":"WISKA BRACEFITTING EBFS-12-20-BG M20 RAL7031",
    "0403106":"WISKA SPRINTGLAND M12 ESKV12 RAL9005",
    "0403108":"WISKA TUERCA M12 EMUG12 RAL9005",
    "0403110":"WISKA TUERCA M20 EMUG20 BK",
    "0403161":"WISKA TUERCA M25 EMUG25 BK",
    "0403193":"WISKA TUERCA M40 EMUG40 BK",
    "0403217":"WISKA TRISHOT ETKV 20 LG",
    "0403220":"FLEXA RACOR DN17 M20X1 NEGRO"
  },
  pressTypes: {
    NW36:       {label:"NW36 WISKA + TUERCA M40",visualDiameterCm:5.6,color:"#1d4ed8",size:"LARGE",sourceDiameterMm:56,connectionEligible:true,evxIds:["0403192","0403193"]},
    NW23:       {label:"NW23 WISKA + TUERCA M25",visualDiameterCm:4.3,color:"#0f766e",size:"LARGE",sourceDiameterMm:43,connectionEligible:true,evxIds:["0403191","0403161"]},
    NW17:       {label:"NW17 FLEXA",visualDiameterCm:3.3,color:"#60a5fa",size:"SMALL",sourceDiameterMm:33,connectionEligible:true,evxIds:["0403220","0403110"]},
    NW12:       {label:"NW12 WISKA + TUERCA M20",visualDiameterCm:3.3,color:"#7c3aed",size:"SMALL",sourceDiameterMm:33,connectionEligible:true,evxIds:["0403187","0403110"]},
    M12:        {label:"SPRINTGLAND M12",visualDiameterCm:2.5,color:"#64748b",size:"SMALL",sourceDiameterMm:25,evxIds:["0403106","0403108"]},
    TRISHOT_M20:{label:"TRISHOT M20 · BARRA DE TIERRA",visualDiameterCm:3.3,color:"#f59e0b",size:"SMALL",sourceDiameterMm:33,connectionEligible:false,role:"GROUND_ONLY",evxIds:["0403217","0403110"]},
    DRAINPLUG:  {label:"DRAINPLUG",visualDiameterCm:3.3,color:"#111827",size:"FIXED",sourceDiameterMm:33}
  },
  enclosures: {
    BOARD_22X11_5: {
      label:"BASE INFERIOR 22 × 11,5 CM",
      widthCm:22,heightCm:11.5,
      provenance:"DIMENSIONES POR FAMILIA + COORDENADAS ENTREGADAS POR USUARIO / FOTO IMG_1918",
      layouts:{SEVEN_POINT:{slots:[
        {x:6,y:7.2},{x:11.5,y:7.2,defaultPress:"DRAINPLUG",locked:true},{x:17,y:7.2},
        {x:3,y:3.2},{x:9,y:3.2},{x:14,y:3.2},{x:20,y:3.2}
      ]}}
    },
    BOARD_32X17: {
      label:"BASE INFERIOR 32 × 17 CM",
      widthCm:32,heightCm:17,
      provenance:"DIMENSIONES Y PATRÓN INICIAL TP ENTREGADOS; POSICIONES EDITABLES CON ATRACCIÓN",
      layouts:{TP_FLEX:{slots:[
        {x:10.67,y:8.5,role:"LARGE"},{x:18.1,y:8.5,role:"LARGE"},{x:24.55,y:8.5,role:"LARGE"},
        {x:28.2,y:11.5,role:"SMALL"},{x:5.3,y:4.5},{x:16,y:4.5},{x:27,y:4.5}
      ]}}
    },
    BOARD_16X7: {
      label:"BASE INFERIOR 16 × 7 CM",
      widthCm:16,heightCm:7,
      provenance:"DIMENSIONES Y POSICIONES ENTREGADAS POR USUARIO",
      layouts:{
        THREE_INLINE:{slots:[{x:3.5,y:3.5,role:"LARGE"},{x:8,y:3.5,role:"SMALL"},{x:12.5,y:3.5,role:"LARGE"}]},
        TDX21_FINAL:{slots:[{x:4.5,y:3.5,role:"LARGE"},{x:11.5,y:3.5,role:"SMALL"}],maxPresses:2},
        AX22_IP67_TRIANGLE:{slots:[
          {x:3.5,y:3.5,role:"LARGE"},
          {x:10,y:1.77,role:"SMALL"},{x:14,y:1.77,role:"SMALL"},{x:12,y:5.23,role:"SMALL"}
        ],provenance:"AX2.2 IP67 · TRIÁNGULO EQUILÁTERO DERIVADO EN LA MITAD DERECHA; VALIDAR EN PROTOTIPO FÍSICO"},
        AX23_SINGLE_LEFT:{slots:[
          {x:3.5,y:3.5,role:"LARGE"}
        ],maxPresses:1,provenance:"AX2.3 · ÚNICO ATRACTOR HABILITADO EN EL LADO IZQUIERDO"}
      }
    }
  },
  boardModels: {
    "0205008":{family:"TP",enclosure:"BOARD_32X17",layout:"TP_FLEX"},
    "0205010":{family:"TP",enclosure:"BOARD_32X17",layout:"TP_FLEX"},
    "0205009":{family:"TP",enclosure:"BOARD_32X17",layout:"TP_FLEX"},
    "0205011":{family:"TP",enclosure:"BOARD_32X17",layout:"TP_FLEX"},
    "0205012":{family:"TDA",enclosure:"BOARD_22X11_5",layout:"SEVEN_POINT"},
    "0205013":{family:"TDA",enclosure:"BOARD_22X11_5",layout:"SEVEN_POINT"},
    "0205049":{family:"TDX",enclosure:"BOARD_22X11_5",layout:"SEVEN_POINT"},
    "0205050":{family:"TDX",enclosure:"BOARD_22X11_5",layout:"SEVEN_POINT"},
    "0205043":{family:"TDX",enclosure:"BOARD_16X7",layout:"THREE_INLINE"},
    "0205046":{family:"TDX",enclosure:"BOARD_16X7",layout:"THREE_INLINE"},
    "0205047":{family:"TDX",enclosure:"BOARD_16X7",layout:"THREE_INLINE"},
    "0205051":{family:"TDX",enclosure:"BOARD_16X7",layout:"AX22_IP67_TRIANGLE"},
    "0205052":{family:"TDX",enclosure:"BOARD_16X7",layout:"AX23_SINGLE_LEFT"},
    "0205048":{family:"TDX",enclosure:"BOARD_16X7",layout:"THREE_INLINE"},
    "TDX_AX21_FINAL":{family:"TDX",enclosure:"BOARD_16X7",layout:"TDX21_FINAL",provisionalId:true}
  },
  tdxVisuals: {
    "0205043":{type:"AX1",variant:"DIRECT",glyph:"→",outline:"#2563eb",meaning:"DERIVACIÓN SIMPLE"},
    "0205046":{type:"AX2.0",variant:"PLUG_PASS",glyph:"⇥",outline:"#0891b2",meaning:"PASO CON PLUGS"},
    "0205047":{type:"AX2.1",variant:"SIGNAL_PASS",glyph:"↠",outline:"#7c3aed",meaning:"PASO CON SEÑALES"},
    "0205051":{type:"AX2.2",variant:"IP67_BRANCH",glyph:"⇶",outline:"#ea580c",meaning:"PASO Y ENCHUFE IP67"},
    "0205052":{type:"AX2.3",variant:"SINGLE_LEFT",glyph:"↦",outline:"#dc2626",meaning:"PASO A ENCHUFES · ATRACTOR IZQUIERDO"},
    "0205048":{type:"AX3",variant:"PROTECTED_PASS",glyph:"↦",outline:"#059669",meaning:"PASO PROTEGIDO 16A"},
    "0205049":{type:"AX4",variant:"DUAL_POWER",glyph:"⇉",outline:"#4f46e5",meaning:"PASO CON DOS SALIDAS DE POTENCIA"},
    "0205050":{type:"AX5",variant:"BREAKER_PASS",glyph:"⇥",outline:"#be123c",meaning:"BREAKER MODULAR Y PASO"},
    "TDX_AX21_FINAL":{type:"AX2.1 FINAL",variant:"FINAL_PASS",glyph:"↣",outline:"#0f172a",meaning:"TERMINAL NW36 + NW17"}
  },
  harnessCatalog: [
    {id:"A-1",cage:"30x30",lamps:[{color:"ROJO",positionM:8},{color:"NEGRO",positionM:22}]},
    {id:"A-2",cage:"30x30",lamps:[{color:"NEGRO",positionM:15}]},
    {id:"B-1",cage:"40x40",lamps:[{color:"AMARILLO",positionM:12},{color:"NEGRO",positionM:28}]},
    {id:"B-2",cage:"40x40",lamps:[{color:"NEGRO",positionM:20}]},
    {id:"B-3",cage:"40x40",lamps:[{color:"AMARILLO",positionM:10},{color:"ROJO",positionM:20},{color:"NEGRO",positionM:30}]},
    {id:"B-4",cage:"40x40",lamps:[{color:"ROJO",positionM:13},{color:"NEGRO",positionM:27}]},
    {id:"C-1",cage:"50x50",lamps:[{color:"AZUL",positionM:12.5},{color:"AMARILLO",positionM:25},{color:"ROJO",positionM:37.5}]},
    {id:"C-2",cage:"50x50",lamps:[{color:"AMARILLO",positionM:16.5},{color:"ROJO",positionM:33.5}]}
  ],
  connectionRules: [
    {families:["TP","TDX"],relation:"ALIMENTACION",presses:["NW36","NW23"]},
    {families:["TDX","TDX"],relation:"PASO",presses:["NW36","NW23"]},
    {families:["TDX","TDA"],relation:"DERIVACION",presses:["NW36","NW17"]},
    {families:["TDX","DB"],relation:"DRIVERBOX",presses:["NW17"],limits:{DB:1}},
    {families:["TDX","ESTIMATOR"],relation:"ESTIMADOR",presses:["NW12"]}
  ],
  defaultPresses: {
    TP:["NW36","NW36"], TDA:["NW36","NW36"], DB:["NW17"], ESTIMATOR:["NW12"],
    TDX:{"0205047":["NW36","NW36"],"0205052":["NW36","NW17","NW17","NW12"],DEFAULT:["NW36","NW36","NW17"]}
  },
  colors:{boards:"#2563eb",boardExtras:"#eab308",driverBoxes:"#b87333"},
  unresolved:[
    "EL IDENTIFICADOR EVX DEL PRODUCTO TD AX2.1 FINAL ESTÁ PENDIENTE; SE USA LA CLAVE PROVISIONAL TDX_AX21_FINAL."
  ]
});
