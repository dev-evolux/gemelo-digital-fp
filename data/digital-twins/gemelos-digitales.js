/* Generado desde gemelo-digital-stokes.json; no editar manualmente. */
window.EVOLUX_DIGITAL_TWINS=window.EVOLUX_DIGITAL_TWINS||{};
window.EVOLUX_DIGITAL_TWINS["multi-x-stokes-2025"]={
  "schemaVersion": "1.0.0",
  "twinId": "multi-x-stokes-2025",
  "name": "Gemelo digital · Multi X · Stokes",
  "status": "AS_BUILT_PARTIAL",
  "generatedAt": "2026-07-20T13:33:36.558Z",
  "identity": {
    "client": "MULTI X",
    "center": "STOKES",
    "projectCode": "MULTIX-STOKES-2025",
    "deliveryRequired": "2025-11-07"
  },
  "sourceDocuments": [
    {
      "role": "REQUIREMENT",
      "file": "REQUERIMIENTO MATERIALES FP EVOLUX CENTRO STOKES.xlsx",
      "sheets": [
        "INFO CENTRO!A1:H21",
        "MATERIALES!A1:G30"
      ]
    },
    {
      "role": "DELIVERY",
      "file": "ENTREGA EVX BMS MULTIX STOKES 2025.xlsx",
      "sheets": [
        "MATERIALES!A1:H48",
        "SERIES!A1:I19",
        "ARNESES!A1:L37",
        "CHECK LIST TALLER!A1:D39"
      ]
    }
  ],
  "center": {
    "cageCount": 14,
    "cageType": "40x40",
    "layoutGrid": {
      "rows": 2,
      "columns": 7,
      "source": "INFERRED_FROM_COUNT"
    },
    "guideRope": {
      "lengthM": 45,
      "perCage": 2,
      "totalLengthM": 1310
    },
    "lighting": {
      "powerPerLampW": 600,
      "regularLampCount": 56,
      "backupLampCount": 2
    }
  },
  "requirement": {
    "materials": [
      {
        "id": "SERV",
        "description": "ARMADO DRIVER BOX",
        "obs": "8 DRIVERS JX2",
        "required": 8,
        "info": "6 ATRILES CON 8 DRIVERS Y 2 CON 4 DRIVERS (DEJAR CHICOTE DE 15 CMS DENTRO DE CAJA WISKA)"
      },
      {
        "id": "SERV",
        "description": "PREPARACIÓN DRIVERS",
        "obs": "600W",
        "required": 56,
        "info": "CONFIGURAR A 600 WATTS+2 BACKUP"
      },
      {
        "id": "SERV",
        "description": "PREPARACIÓN ARNÉS SIMPLE",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "SERV",
        "description": "PREPARACIÓN ARNÉS DOBLE",
        "obs": "JAULA 40M B-2",
        "required": 28,
        "info": ""
      },
      {
        "id": "SERV",
        "description": "PREPARACIÓN ARNÉS TRIPLE",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "SERV",
        "description": "ALARGADOR CABLE LAMPARA + CONECTORES + CONDUIT 4.5M",
        "obs": "24",
        "required": 24,
        "info": ""
      },
      {
        "id": "0205008",
        "description": "TP 1X80A NHP430",
        "obs": "1",
        "required": 1,
        "info": "3 PRENSAS NW 36---REUTILIZAR TP EN MANTENCION"
      },
      {
        "id": "0205009",
        "description": "TP 1X125A NHP430",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "0205010",
        "description": "TP 2X MAX 80A NHP430",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "0205011",
        "description": "TP 2X MAX 125A NHP430",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "0205070",
        "description": "TP KIT DATALOGGER V1.0 RPi ETHERNET",
        "obs": "1",
        "required": 1,
        "info": ""
      },
      {
        "id": "0205043",
        "description": "TD AX1: NHP330",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "0205046",
        "description": "TD AX2.0: NHP175 CAJA PASO WAGO285+PLUGS",
        "obs": "CON BORNE SEÑALES",
        "required": 1,
        "info": "1 CAJA 2 PRENSAS NW36+1 NW17"
      },
      {
        "id": "0205047",
        "description": "TD AX2.1: NHP175 CAJA PASO WAGO2016",
        "obs": "CON BORNE SEÑALES",
        "required": 3,
        "info": "2 CAJAS 2 PRENSAS NW36+1 NW17--1 CAJA 1 PRENSA NW36+1NW17"
      },
      {
        "id": "0205051",
        "description": "TD AX2.2: NHP175 CAJA PASO ENCHUFES + ENCHUFE IP67",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "0205052",
        "description": "TD AX2.3: NHP175 CAJA PASO ENCHUFES",
        "obs": "8",
        "required": 8,
        "info": "CAJA DE PASO + ENCHUFE ESTIMADOR--1 PRENSA NW36+1 NW17"
      },
      {
        "id": "0205048",
        "description": "TD AX3: NHP330 CAJA PASO + 16A 2P",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "0205049",
        "description": "TD AX4: NHP330 CAJA PASO + 16A 2P + 20A 3P",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "0205050",
        "description": "TD AX5: NHP330 BREAKER MODULO + PASO",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "0205012",
        "description": "TDA JX2: NHP330",
        "obs": "3P 16A",
        "required": 1,
        "info": "2 PRENSAS NW36+2 PRENSAS NW 17+1 NW10 c/u----FABRICAR"
      },
      {
        "id": "0205013",
        "description": "TDA JX4: NHP330",
        "obs": "3P 20A",
        "required": 3,
        "info": "2 PRENSAS NW36+2 PRENSAS NW 17+1 NW10 c/u----FABRICAR"
      },
      {
        "id": "0205058",
        "description": "KIT ENCHUFE INDUSTRIAL AZUL 2P+T IP67 + PLACA MONTAJE",
        "obs": "0",
        "required": 0,
        "info": ""
      },
      {
        "id": "0205059",
        "description": "KIT ENCHUFE ESTIMADOR TDA DIFERENCIAL 6A",
        "obs": "4",
        "required": 4,
        "info": "INSTALADO EN TDA"
      },
      {
        "id": "0205064",
        "description": "KIT PARA LUZ PERIMETRAL 2x100W",
        "obs": "4",
        "required": 4,
        "info": "INSTALADO EN TDA"
      },
      {
        "id": "0201042",
        "description": "NEXUS SLM 110W + SILICONA + ASA PHC + ALARGUE 4M CABLES",
        "obs": "30",
        "required": 30,
        "info": "30Cms Corrugado con Termo.ç"
      }
    ],
    "boards": [
      {
        "modelId": "0205008",
        "qty": 1,
        "options": {
          "signal": "CON SEÑALES FP",
          "earth": "sin"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 3
          }
        ],
        "notes": "REUTILIZAR TP EN MANTENCIÓN"
      },
      {
        "modelId": "0205046",
        "qty": 1,
        "options": {
          "signal": "CON SEÑALES",
          "earth": "sin"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 2
          },
          {
            "id": "NW17",
            "qty": 1
          }
        ]
      },
      {
        "modelId": "0205047",
        "qty": 2,
        "options": {
          "signal": "CON SEÑALES",
          "earth": "sin"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 2
          },
          {
            "id": "NW17",
            "qty": 1
          }
        ]
      },
      {
        "modelId": "0205047",
        "qty": 1,
        "options": {
          "signal": "CON SEÑALES",
          "earth": "sin"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 1
          },
          {
            "id": "NW17",
            "qty": 1
          }
        ]
      },
      {
        "modelId": "0205052",
        "qty": 8,
        "options": {
          "signal": "SIN SEÑALES",
          "earth": "sin"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 1
          },
          {
            "id": "NW17",
            "qty": 1
          }
        ],
        "notes": "SOLICITADO COMO AX2.3"
      },
      {
        "modelId": "0205012",
        "qty": 1,
        "options": {
          "amperage": 16,
          "earth": "4mm2"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 2
          },
          {
            "id": "NW17",
            "qty": 2
          },
          {
            "id": "M12",
            "qty": 1
          }
        ]
      },
      {
        "modelId": "0205013",
        "qty": 3,
        "options": {
          "amperage": 20,
          "earth": "4mm2"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 2
          },
          {
            "id": "NW17",
            "qty": 2
          },
          {
            "id": "M12",
            "qty": 1
          }
        ]
      }
    ],
    "boardExtras": [
      {
        "modelId": "0205070",
        "qty": 1
      },
      {
        "modelId": "0205059",
        "qty": 4,
        "relation": "INSTALLED_IN_TDA"
      },
      {
        "modelId": "0205064",
        "qty": 4,
        "relation": "INSTALLED_IN_TDA"
      },
      {
        "modelId": "0201042",
        "qty": 30
      }
    ],
    "driverBoxPlan": [
      {
        "model": "JX2",
        "slots": 8,
        "qty": 6,
        "powerW": 600
      },
      {
        "model": "JX1",
        "slots": 4,
        "qty": 2,
        "powerW": 600
      }
    ],
    "backupDriverCount": 2,
    "harnessPlan": {
      "requestedType": "B-2",
      "deliveredType": "B-1",
      "qty": 28,
      "perCage": 2,
      "lampsPerHarness": 2
    },
    "unmodeledExtras": [
      {
        "description": "ALARGADOR CABLE LÁMPARA + CONECTORES + CONDUIT 4.5M",
        "qty": 24
      }
    ]
  },
  "asBuilt": {
    "materials": [
      {
        "id": "ID EVX",
        "description": "DESCRIPCION",
        "obs": "OBS",
        "required": 0,
        "info": "INFO EXTRA"
      },
      {
        "id": "SERV",
        "description": "ARMADO DRIVER BOX",
        "obs": "8 DRIVERS JX2, 4 DRIVERS JX1",
        "required": 8,
        "info": "6 X8 Drivers / 2 X4 Drivers"
      },
      {
        "id": "SERV",
        "description": "PREPARACIÓN DRIVERS",
        "obs": "EUM680, 600W",
        "required": 58,
        "info": "2 BACKUP"
      },
      {
        "id": "SERV",
        "description": "PREPARACIÓN ARNÉS SIMPLE",
        "obs": "0",
        "required": 0,
        "info": "0"
      },
      {
        "id": "SERV",
        "description": "PREPARACIÓN ARNÉS DOBLE",
        "obs": "28",
        "required": 28,
        "info": "0"
      },
      {
        "id": "SERV",
        "description": "PREPARACIÓN ARNÉS TRIPLE",
        "obs": "0",
        "required": 0,
        "info": "0"
      },
      {
        "id": "0205008",
        "description": "TP 1X80A NHP430",
        "obs": "SEÑALES, T.Smart, REG: MED",
        "required": 1,
        "info": "0"
      },
      {
        "id": "0205010",
        "description": "TP 2X MAX 80A NHP430",
        "obs": "SEÑALES, T.Smart",
        "required": 0,
        "info": "0"
      },
      {
        "id": "0205009",
        "description": "TP 1X125A NHP430",
        "obs": "SEÑALES, T.Smart",
        "required": 0,
        "info": "0"
      },
      {
        "id": "TP 2X MAX 125A NHP430",
        "description": "TP 2X MAX 125A NHP430",
        "obs": "SEÑALES, T.Smart",
        "required": 0,
        "info": "0"
      },
      {
        "id": "0205070",
        "description": "TP KIT DATALOGGER V1.0 RPi ETHERNET",
        "obs": "1",
        "required": 1,
        "info": "0"
      },
      {
        "id": "0205043",
        "description": "TD AX1: NHP330",
        "obs": "0",
        "required": 0,
        "info": "ESPECIFICAR PRESAS A INSTALAR"
      },
      {
        "id": "0205046",
        "description": "TD AX2.0: NHP175 CAJA PASO WAGO285+PLUGS",
        "obs": "CON BORNE SEÑALES",
        "required": 1,
        "info": "1 CAJA 2 PRENSAS NW36+1 NW17"
      },
      {
        "id": "0205047",
        "description": "TD AX2.1: NHP175 CAJA PASO WAGO2016",
        "obs": "CON BORNE SEÑALES",
        "required": 3,
        "info": "2 CAJAS 2 PRENSAS NW36+1 NW17--1 CAJA 1 PRENSA NW36+1NW17"
      },
      {
        "id": "0205051",
        "description": "TD AX2.2: NHP175 CAJA PASO ENCHUFES + ENCHUFE IP67",
        "obs": "8",
        "required": 8,
        "info": "ESPECIFICAR PRESAS A INSTALAR"
      },
      {
        "id": "0205048",
        "description": "TD AX3: NHP330 CAJA PASO + 16A 2P",
        "obs": "0",
        "required": 0,
        "info": "ESPECIFICAR PRESAS A INSTALAR"
      },
      {
        "id": "0205049",
        "description": "TD AX4: NHP330 CAJA PASO + 16A 2P + 20A 3P",
        "obs": "0",
        "required": 0,
        "info": "ESPECIFICAR PRESAS A INSTALAR"
      },
      {
        "id": "0205050",
        "description": "TD AX5: NHP330 BREAKER MODULO + PASO",
        "obs": "0",
        "required": 0,
        "info": "ESPECIFICAR PRESAS A INSTALAR"
      },
      {
        "id": "0205012",
        "description": "TDA JX2: NHP330",
        "obs": "3P 16A, IL. PER., E.EST.",
        "required": 1,
        "info": "ESPECIFICAR PRESAS A INSTALAR"
      },
      {
        "id": "0205013",
        "description": "TDA JX4: NHP330",
        "obs": "3P 20A, E.EST., IL. PER.",
        "required": 3,
        "info": "ESPECIFICAR PRESAS A INSTALAR"
      },
      {
        "id": "0205058",
        "description": "KIT ENCHUFE INDUSTRIAL AZUL 2P+T IP67 + PLACA MONTAJE",
        "obs": "0",
        "required": 0,
        "info": "0"
      },
      {
        "id": "0205059",
        "description": "KIT ENCHUFE ESTIMADOR TDA DIFERENCIAL 6A",
        "obs": "4",
        "required": 4,
        "info": "INSTALADO EN TDA"
      },
      {
        "id": "0205064",
        "description": "KIT PARA LUZ PERIMETRAL 2x1000W",
        "obs": "4",
        "required": 4,
        "info": "INSTALADO EN TDA"
      },
      {
        "id": "0201042",
        "description": "NEXUS SLM 110W + SILICONA + ASA PHC + ALARGUE 4M CABLES",
        "obs": "30",
        "required": 30,
        "info": "0"
      },
      {
        "id": "LARGO LÁMPARAS",
        "description": "",
        "obs": "",
        "required": 0,
        "info": ""
      },
      {
        "id": "TOTAL",
        "description": "LARGO TOTAL",
        "obs": "COLOR",
        "required": 0,
        "info": ""
      },
      {
        "id": "56M",
        "description": "56M",
        "obs": "AZUL",
        "required": 0,
        "info": ""
      },
      {
        "id": "28",
        "description": "46M",
        "obs": "AMARILLO",
        "required": 2,
        "info": ""
      },
      {
        "id": "28",
        "description": "36M",
        "obs": "ROJO",
        "required": 0,
        "info": ""
      },
      {
        "id": "26M",
        "description": "26M",
        "obs": "NEGRO",
        "required": 0,
        "info": ""
      },
      {
        "id": "56",
        "description": "",
        "obs": "2",
        "required": 2,
        "info": ""
      },
      {
        "id": "Driverbox",
        "description": "",
        "obs": "",
        "required": 0,
        "info": ""
      },
      {
        "id": "8",
        "description": "Cajas Combi 1210",
        "obs": "",
        "required": 0,
        "info": ""
      },
      {
        "id": "84",
        "description": "Prensas ESKV 20",
        "obs": "",
        "required": 0,
        "info": ""
      },
      {
        "id": "8",
        "description": "Reducciones Wiska RDE20 SAP 403154",
        "obs": "",
        "required": 0,
        "info": ""
      },
      {
        "id": "8",
        "description": "Bracefitting 17-20",
        "obs": "",
        "required": 0,
        "info": ""
      },
      {
        "id": "A todos los drivers se les puso conector nuevo y sellos",
        "description": "A todos los drivers se les puso conector nuevo y sellos",
        "obs": "",
        "required": 0,
        "info": ""
      },
      {
        "id": "Lamparas",
        "description": "",
        "obs": "",
        "required": 0,
        "info": ""
      },
      {
        "id": "25",
        "description": "Lamparas que ya se considero su mantencion en GD 7519",
        "obs": "",
        "required": 0,
        "info": ""
      },
      {
        "id": "33",
        "description": "Lamparas con mantencion completa y conector nuevo + sello conector",
        "obs": "",
        "required": 0,
        "info": ""
      }
    ],
    "boards": [
      {
        "assetId": "TP-MANT-01",
        "kind": "TP",
        "modelId": "0205008",
        "serial": "SN (MANTENCIÓN)",
        "status": "MAINTENANCE",
        "origin": "REUSED"
      },
      {
        "assetId": "TDX-AX20-1",
        "kind": "TDX",
        "modelId": "0205046",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX21-1",
        "kind": "TDX",
        "modelId": "0205047",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX21-2",
        "kind": "TDX",
        "modelId": "0205047",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX21-3",
        "kind": "TDX",
        "modelId": "0205047",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX22-1",
        "kind": "TDX",
        "modelId": "0205051",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX22-2",
        "kind": "TDX",
        "modelId": "0205051",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX22-3",
        "kind": "TDX",
        "modelId": "0205051",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX22-4",
        "kind": "TDX",
        "modelId": "0205051",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX22-5",
        "kind": "TDX",
        "modelId": "0205051",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX22-6",
        "kind": "TDX",
        "modelId": "0205051",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX22-7",
        "kind": "TDX",
        "modelId": "0205051",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDX-AX22-8",
        "kind": "TDX",
        "modelId": "0205051",
        "serial": null,
        "status": "SERIAL_NOT_REQUIRED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDA-JX2-MANT-01",
        "kind": "TDA",
        "modelId": "0205012",
        "serial": "SN (MANTENCIÓN)",
        "amperageA": 16,
        "status": "MAINTENANCE",
        "origin": "REUSED"
      },
      {
        "assetId": "TDA-JX4-1",
        "kind": "TDA",
        "modelId": "0205013",
        "serial": "11250172",
        "amperageA": 20,
        "status": "DELIVERED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDA-JX4-2",
        "kind": "TDA",
        "modelId": "0205013",
        "serial": "11250171",
        "amperageA": 20,
        "status": "DELIVERED",
        "origin": "REQUIRED"
      },
      {
        "assetId": "TDA-JX4-3",
        "kind": "TDA",
        "modelId": "0205013",
        "serial": "11250173",
        "amperageA": 20,
        "status": "DELIVERED",
        "origin": "REQUIRED"
      }
    ],
    "driverBoxes": [
      {
        "assetId": "DB0126",
        "serial": "DB0126",
        "kind": "DB",
        "model": "JX2",
        "slots": 8,
        "powerW": 600,
        "drivers": [
          {
            "assetId": "DRV-2437MT024036",
            "serial": "2437MT024036",
            "position": 1,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2437MT024024",
            "serial": "2437MT024024",
            "position": 2,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2437MT023734",
            "serial": "2437MT023734",
            "position": 3,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2437MT023898",
            "serial": "2437MT023898",
            "position": 4,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016964",
            "serial": "2508MT016964",
            "position": 5,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017166",
            "serial": "2508MT017166",
            "position": 6,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017495",
            "serial": "2508MT017495",
            "position": 7,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017231",
            "serial": "2508MT017231",
            "position": 8,
            "powerW": 600,
            "status": "DELIVERED"
          }
        ],
        "status": "DELIVERED"
      },
      {
        "assetId": "DB0127",
        "serial": "DB0127",
        "kind": "DB",
        "model": "JX2",
        "slots": 8,
        "powerW": 600,
        "drivers": [
          {
            "assetId": "DRV-2508MT017505",
            "serial": "2508MT017505",
            "position": 1,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016966",
            "serial": "2508MT016966",
            "position": 2,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017368",
            "serial": "2508MT017368",
            "position": 3,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016661",
            "serial": "2508MT016661",
            "position": 4,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2437MT023718",
            "serial": "2437MT023718",
            "position": 5,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2437MT023770",
            "serial": "2437MT023770",
            "position": 6,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017271",
            "serial": "2508MT017271",
            "position": 7,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017199",
            "serial": "2508MT017199",
            "position": 8,
            "powerW": 600,
            "status": "DELIVERED"
          }
        ],
        "status": "DELIVERED"
      },
      {
        "assetId": "DB0129",
        "serial": "DB0129",
        "kind": "DB",
        "model": "JX2",
        "slots": 8,
        "powerW": 600,
        "drivers": [
          {
            "assetId": "DRV-2508MT017297",
            "serial": "2508MT017297",
            "position": 1,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017474",
            "serial": "2508MT017474",
            "position": 2,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016916",
            "serial": "2508MT016916",
            "position": 3,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017298",
            "serial": "2508MT017298",
            "position": 4,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017074",
            "serial": "2508MT017074",
            "position": 5,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017128",
            "serial": "2508MT017128",
            "position": 6,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016991",
            "serial": "2508MT016991",
            "position": 7,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017328",
            "serial": "2508MT017328",
            "position": 8,
            "powerW": 600,
            "status": "DELIVERED"
          }
        ],
        "status": "DELIVERED"
      },
      {
        "assetId": "DB0131",
        "serial": "DB0131",
        "kind": "DB",
        "model": "JX2",
        "slots": 8,
        "powerW": 600,
        "drivers": [
          {
            "assetId": "DRV-2508MT017470",
            "serial": "2508MT017470",
            "position": 1,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016715",
            "serial": "2508MT016715",
            "position": 2,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016828",
            "serial": "2508MT016828",
            "position": 3,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017387",
            "serial": "2508MT017387",
            "position": 4,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017471",
            "serial": "2508MT017471",
            "position": 5,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017244",
            "serial": "2508MT017244",
            "position": 6,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017335",
            "serial": "2508MT017335",
            "position": 7,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017169",
            "serial": "2508MT017169",
            "position": 8,
            "powerW": 600,
            "status": "DELIVERED"
          }
        ],
        "status": "DELIVERED"
      },
      {
        "assetId": "DB0133",
        "serial": "DB0133",
        "kind": "DB",
        "model": "JX2",
        "slots": 8,
        "powerW": 600,
        "drivers": [
          {
            "assetId": "DRV-2508MT017263",
            "serial": "2508MT017263",
            "position": 1,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2437MT023988",
            "serial": "2437MT023988",
            "position": 2,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017252",
            "serial": "2508MT017252",
            "position": 3,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017423",
            "serial": "2508MT017423",
            "position": 4,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016626",
            "serial": "2508MT016626",
            "position": 5,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016726",
            "serial": "2508MT016726",
            "position": 6,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017498",
            "serial": "2508MT017498",
            "position": 7,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017336",
            "serial": "2508MT017336",
            "position": 8,
            "powerW": 600,
            "status": "DELIVERED"
          }
        ],
        "status": "DELIVERED"
      },
      {
        "assetId": "DB0134",
        "serial": "DB0134",
        "kind": "DB",
        "model": "JX2",
        "slots": 8,
        "powerW": 600,
        "drivers": [
          {
            "assetId": "DRV-2437MT024013",
            "serial": "2437MT024013",
            "position": 1,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017217",
            "serial": "2508MT017217",
            "position": 2,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016709",
            "serial": "2508MT016709",
            "position": 3,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016847",
            "serial": "2508MT016847",
            "position": 4,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016816",
            "serial": "2508MT016816",
            "position": 5,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016993",
            "serial": "2508MT016993",
            "position": 6,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017454",
            "serial": "2508MT017454",
            "position": 7,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2437MT023846",
            "serial": "2437MT023846",
            "position": 8,
            "powerW": 600,
            "status": "DELIVERED"
          }
        ],
        "status": "DELIVERED"
      },
      {
        "assetId": "DB0138",
        "serial": "DB0138",
        "kind": "DB",
        "model": "JX1",
        "slots": 4,
        "powerW": 600,
        "drivers": [
          {
            "assetId": "DRV-2508MT016919",
            "serial": "2508MT016919",
            "position": 1,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016823",
            "serial": "2508MT016823",
            "position": 2,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2437MT023638",
            "serial": "2437MT023638",
            "position": 3,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016569",
            "serial": "2508MT016569",
            "position": 4,
            "powerW": 600,
            "status": "DELIVERED"
          }
        ],
        "status": "DELIVERED"
      },
      {
        "assetId": "DB0139",
        "serial": "DB0139",
        "kind": "DB",
        "model": "JX1",
        "slots": 4,
        "powerW": 600,
        "drivers": [
          {
            "assetId": "DRV-2508MT017548",
            "serial": "2508MT017548",
            "position": 1,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016637",
            "serial": "2508MT016637",
            "position": 2,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT016685",
            "serial": "2508MT016685",
            "position": 3,
            "powerW": 600,
            "status": "DELIVERED"
          },
          {
            "assetId": "DRV-2508MT017020",
            "serial": "2508MT017020",
            "position": 4,
            "powerW": 600,
            "status": "DELIVERED"
          }
        ],
        "status": "DELIVERED"
      }
    ],
    "backupDrivers": [
      {
        "assetId": "DRV-BACKUP-1",
        "serial": "2508MT017196",
        "powerW": 600,
        "status": "DELIVERED"
      },
      {
        "assetId": "DRV-BACKUP-2",
        "serial": "2508MT017461",
        "powerW": 600,
        "status": "DELIVERED"
      }
    ],
    "harnesses": [
      {
        "assetId": "B00298200",
        "serial": "B00298200",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 0,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5772",
            "serial": "5772",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5695",
            "serial": "5695",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299415",
        "serial": "B00299415",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 0,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5733",
            "serial": "5733",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5517",
            "serial": "5517",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299416",
        "serial": "B00299416",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 1,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5700",
            "serial": "5700",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5855",
            "serial": "5855",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299417",
        "serial": "B00299417",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 1,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5699",
            "serial": "5699",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5742",
            "serial": "5742",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299418",
        "serial": "B00299418",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 2,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5522",
            "serial": "5522",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5853",
            "serial": "5853",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299419",
        "serial": "B00299419",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 2,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5763",
            "serial": "5763",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5674",
            "serial": "5674",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299420",
        "serial": "B00299420",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 3,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6265",
            "serial": "6265",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-6007",
            "serial": "6007",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299421",
        "serial": "B00299421",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 3,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5766",
            "serial": "5766",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5785",
            "serial": "5785",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299422",
        "serial": "B00299422",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 4,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6023",
            "serial": "6023",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5852",
            "serial": "5852",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299423",
        "serial": "B00299423",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 4,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6013",
            "serial": "6013",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5858",
            "serial": "5858",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299424",
        "serial": "B00299424",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 5,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6029",
            "serial": "6029",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5983",
            "serial": "5983",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299425",
        "serial": "B00299425",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 5,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5992",
            "serial": "5992",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5637",
            "serial": "5637",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299426",
        "serial": "B00299426",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 6,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6022",
            "serial": "6022",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-6035",
            "serial": "6035",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299427",
        "serial": "B00299427",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 6,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5756",
            "serial": "5756",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5928",
            "serial": "5928",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299428",
        "serial": "B00299428",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 7,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6005",
            "serial": "6005",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5801",
            "serial": "5801",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299429",
        "serial": "B00299429",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 7,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5996",
            "serial": "5996",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5718",
            "serial": "5718",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299430",
        "serial": "B00299430",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 8,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5729",
            "serial": "5729",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5711",
            "serial": "5711",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299431",
        "serial": "B00299431",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 8,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5972",
            "serial": "5972",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5804",
            "serial": "5804",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299432",
        "serial": "B00299432",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 9,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5716",
            "serial": "5716",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5730",
            "serial": "5730",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299433",
        "serial": "B00299433",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 9,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5841",
            "serial": "5841",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5739",
            "serial": "5739",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299434",
        "serial": "B00299434",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 10,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5982",
            "serial": "5982",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5978",
            "serial": "5978",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299435",
        "serial": "B00299435",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 10,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6223",
            "serial": "6223",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5980",
            "serial": "5980",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299436",
        "serial": "B00299436",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 11,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6004",
            "serial": "6004",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-6011",
            "serial": "6011",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299437",
        "serial": "B00299437",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 11,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5999",
            "serial": "5999",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5957",
            "serial": "5957",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299438",
        "serial": "B00299438",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 12,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6254",
            "serial": "6254",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5977",
            "serial": "5977",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299439",
        "serial": "B00299439",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 12,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6027",
            "serial": "6027",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-6024",
            "serial": "6024",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299440",
        "serial": "B00299440",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 13,
        "cageSlot": 0,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-6008",
            "serial": "6008",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-6031",
            "serial": "6031",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      },
      {
        "assetId": "B00299441",
        "serial": "B00299441",
        "kind": "HARNESS",
        "type": "B-1",
        "cageIndex": 13,
        "cageSlot": 1,
        "status": "DELIVERED",
        "lamps": [
          {
            "assetId": "LAMP-5657",
            "serial": "5657",
            "color": "AMARILLO",
            "lengthM": 46,
            "status": "DELIVERED"
          },
          {
            "assetId": "LAMP-5975",
            "serial": "5975",
            "color": "NEGRO",
            "lengthM": 26,
            "status": "DELIVERED"
          }
        ]
      }
    ],
    "backupLamps": [
      {
        "assetId": "LAMP-BACKUP-5671",
        "serial": "5671",
        "color": "AMARILLO",
        "lengthM": 46,
        "status": "DELIVERED",
        "backupIndex": 1
      },
      {
        "assetId": "LAMP-BACKUP-6034",
        "serial": "6034",
        "color": "AMARILLO",
        "lengthM": 46,
        "status": "DELIVERED",
        "backupIndex": 2
      }
    ],
    "checklist": [
      {
        "section": "TP",
        "item": "ARMADOR",
        "checked": true,
        "responsible": "MG",
        "observation": null
      },
      {
        "section": "TP",
        "item": "HOROMETRO",
        "checked": false,
        "responsible": "NO",
        "observation": "HRS: 00000"
      },
      {
        "section": "TP",
        "item": "REGULACIÓN INTERRUPTOR PRINCIPAL",
        "checked": true,
        "responsible": "MG",
        "observation": "NO REGULABLE"
      },
      {
        "section": "TP",
        "item": "TORQUE INTERRUPTORES",
        "checked": true,
        "responsible": "MG",
        "observation": null
      },
      {
        "section": "TP",
        "item": "SERIGRAFIA Interruptores + Traingulo",
        "checked": true,
        "responsible": "MG",
        "observation": null
      },
      {
        "section": "TP",
        "item": "SELECTOR + Stickers",
        "checked": true,
        "responsible": "MG",
        "observation": null
      },
      {
        "section": "TP",
        "item": "CORROSION X. Bornes",
        "checked": true,
        "responsible": "MG",
        "observation": null
      },
      {
        "section": "TP",
        "item": "REVISION ELÉCTRICO",
        "checked": true,
        "responsible": "MG",
        "observation": null
      },
      {
        "section": "TP",
        "item": "BRACE FITTING.",
        "checked": true,
        "responsible": "GC",
        "observation": "NW36 X3"
      },
      {
        "section": "TP",
        "item": "PERNOS",
        "checked": false,
        "responsible": null,
        "observation": null
      },
      {
        "section": "TDA",
        "item": "ARMADOR",
        "checked": true,
        "responsible": "GC",
        "observation": null
      },
      {
        "section": "TDA",
        "item": "TORQUE INTERRUPTORES",
        "checked": true,
        "responsible": "GC",
        "observation": null
      },
      {
        "section": "TDA",
        "item": "SERIGRAFIA: Triangulo, Interruptores",
        "checked": true,
        "responsible": "GC",
        "observation": null
      },
      {
        "section": "TDA",
        "item": "TIEMPO TIMER",
        "checked": true,
        "responsible": "MG",
        "observation": null
      },
      {
        "section": "TDA",
        "item": "CORROSION X Bornes",
        "checked": true,
        "responsible": "GC",
        "observation": null
      },
      {
        "section": "TDA",
        "item": "REVISION ELÉCTRICO",
        "checked": true,
        "responsible": "MG",
        "observation": null
      },
      {
        "section": "TDA",
        "item": "BRACE FITTING.",
        "checked": true,
        "responsible": "GC",
        "observation": null
      },
      {
        "section": "TDA",
        "item": "DRAIN PLUG",
        "checked": true,
        "responsible": "GC",
        "observation": null
      },
      {
        "section": "TDA",
        "item": "PERNOS",
        "checked": true,
        "responsible": "GC",
        "observation": null
      },
      {
        "section": "PEDESTAL DRIVERS",
        "item": "ARMADOR",
        "checked": true,
        "responsible": "IGNACIO",
        "observation": null
      },
      {
        "section": "PEDESTAL DRIVERS",
        "item": "APRIETE PERNOS",
        "checked": true,
        "responsible": "NC",
        "observation": null
      },
      {
        "section": "PEDESTAL DRIVERS",
        "item": "SERIGRAFIA",
        "checked": true,
        "responsible": "NC",
        "observation": null
      },
      {
        "section": "PEDESTAL DRIVERS",
        "item": "GRASA ANTICORROSIVA",
        "checked": true,
        "responsible": "NC",
        "observation": null
      },
      {
        "section": "PEDESTAL DRIVERS",
        "item": "AMARRA CABLES",
        "checked": true,
        "responsible": "NC",
        "observation": null
      },
      {
        "section": "PEDESTAL DRIVERS",
        "item": "APRIETE PRENSAS",
        "checked": true,
        "responsible": "NC",
        "observation": null
      },
      {
        "section": "PEDESTAL DRIVERS",
        "item": "REVISION CONECTORES TE",
        "checked": true,
        "responsible": "SE",
        "observation": "CONECTORES SELLADO INTERNO"
      },
      {
        "section": "NHP PASO",
        "item": "SERIGRAFIA",
        "checked": true,
        "responsible": "GC",
        "observation": null
      },
      {
        "section": "NHP PASO",
        "item": "CORROSION X  Bornes",
        "checked": true,
        "responsible": "GC",
        "observation": null
      },
      {
        "section": "NHP PASO",
        "item": "APRIETE PRENSAS",
        "checked": true,
        "responsible": "GC",
        "observation": null
      },
      {
        "section": "DRIVERS",
        "item": "ARMADOR",
        "checked": true,
        "responsible": "SE",
        "observation": null
      },
      {
        "section": "DRIVERS",
        "item": "CONECTOR TE (CorrosionX / Molykote)",
        "checked": true,
        "responsible": "SE",
        "observation": null
      },
      {
        "section": "DRIVERS",
        "item": "CONECTOR TECHNO (CorrosionX, Molykote, Ferrule)",
        "checked": true,
        "responsible": "SE",
        "observation": null
      },
      {
        "section": "DRIVERS",
        "item": "PROGRAMACION",
        "checked": true,
        "responsible": "FG",
        "observation": "600W"
      }
    ]
  },
  "interfaceConfig": {
    "boards": [
      {
        "modelId": "0205008",
        "qty": 1,
        "options": {
          "signal": "CON SEÑALES FP",
          "earth": "sin"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 3
          }
        ],
        "notes": "REUTILIZADO DESDE MANTENCIÓN"
      },
      {
        "modelId": "0205046",
        "qty": 1,
        "options": {
          "signal": "CON SEÑALES",
          "earth": "sin"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 2
          },
          {
            "id": "NW17",
            "qty": 1
          }
        ]
      },
      {
        "modelId": "0205047",
        "qty": 2,
        "options": {
          "signal": "CON SEÑALES",
          "earth": "sin"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 2
          },
          {
            "id": "NW17",
            "qty": 1
          }
        ]
      },
      {
        "modelId": "0205047",
        "qty": 1,
        "options": {
          "signal": "CON SEÑALES",
          "earth": "sin"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 1
          },
          {
            "id": "NW17",
            "qty": 1
          }
        ]
      },
      {
        "modelId": "0205051",
        "qty": 8,
        "options": {
          "signal": "SIN SEÑALES",
          "earth": "sin"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 1
          },
          {
            "id": "NW17",
            "qty": 1
          }
        ],
        "notes": "ESTADO ENTREGADO AX2.2; SOLICITADO COMO AX2.3"
      },
      {
        "modelId": "0205012",
        "qty": 1,
        "options": {
          "amperage": 16,
          "earth": "4mm2"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 2
          },
          {
            "id": "NW17",
            "qty": 2
          },
          {
            "id": "M12",
            "qty": 1
          }
        ],
        "notes": "REUTILIZADO DESDE MANTENCIÓN"
      },
      {
        "modelId": "0205013",
        "qty": 3,
        "options": {
          "amperage": 20,
          "earth": "4mm2"
        },
        "presses": [
          {
            "id": "NW36",
            "qty": 2
          },
          {
            "id": "NW17",
            "qty": 2
          },
          {
            "id": "M12",
            "qty": 1
          }
        ]
      }
    ],
    "boardExtras": [
      {
        "modelId": "0205070",
        "qty": 1
      },
      {
        "modelId": "0205059",
        "qty": 4,
        "relation": "INSTALLED_IN_TDA"
      },
      {
        "modelId": "0205064",
        "qty": 4,
        "relation": "INSTALLED_IN_TDA"
      },
      {
        "modelId": "0201042",
        "qty": 30
      }
    ],
    "driverBoxPlan": [
      {
        "model": "JX2",
        "slots": 8,
        "qty": 6,
        "powerW": 600
      },
      {
        "model": "JX1",
        "slots": 4,
        "qty": 2,
        "powerW": 600
      }
    ],
    "backupDriverCount": 2,
    "harnessPlan": {
      "type": "B-1",
      "qty": 28,
      "perCage": 2,
      "lampsPerHarness": 2
    }
  },
  "relationships": {
    "tdaDriverBoxes": [
      {
        "fromAssetId": "TDA-JX2-MANT-01",
        "toAssetId": "DB0126",
        "status": "INFERRED",
        "basis": "Capacity-balanced: 2 DB per TDA"
      },
      {
        "fromAssetId": "TDA-JX2-MANT-01",
        "toAssetId": "DB0127",
        "status": "INFERRED",
        "basis": "Capacity-balanced: 2 DB per TDA"
      },
      {
        "fromAssetId": "TDA-JX4-1",
        "toAssetId": "DB0129",
        "status": "INFERRED",
        "basis": "Capacity-balanced: 2 DB per TDA"
      },
      {
        "fromAssetId": "TDA-JX4-1",
        "toAssetId": "DB0131",
        "status": "INFERRED",
        "basis": "Capacity-balanced: 2 DB per TDA"
      },
      {
        "fromAssetId": "TDA-JX4-2",
        "toAssetId": "DB0133",
        "status": "INFERRED",
        "basis": "Capacity-balanced: 2 DB per TDA"
      },
      {
        "fromAssetId": "TDA-JX4-2",
        "toAssetId": "DB0134",
        "status": "INFERRED",
        "basis": "Capacity-balanced: 2 DB per TDA"
      },
      {
        "fromAssetId": "TDA-JX4-3",
        "toAssetId": "DB0138",
        "status": "INFERRED",
        "basis": "Capacity-balanced: 2 DB per TDA"
      },
      {
        "fromAssetId": "TDA-JX4-3",
        "toAssetId": "DB0139",
        "status": "INFERRED",
        "basis": "Capacity-balanced: 2 DB per TDA"
      }
    ],
    "driverLamps": [],
    "harnessLamps": [
      {
        "fromAssetId": "B00298200",
        "toAssetId": "LAMP-5772",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00298200",
        "toAssetId": "LAMP-5695",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299415",
        "toAssetId": "LAMP-5733",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299415",
        "toAssetId": "LAMP-5517",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299416",
        "toAssetId": "LAMP-5700",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299416",
        "toAssetId": "LAMP-5855",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299417",
        "toAssetId": "LAMP-5699",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299417",
        "toAssetId": "LAMP-5742",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299418",
        "toAssetId": "LAMP-5522",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299418",
        "toAssetId": "LAMP-5853",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299419",
        "toAssetId": "LAMP-5763",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299419",
        "toAssetId": "LAMP-5674",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299420",
        "toAssetId": "LAMP-6265",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299420",
        "toAssetId": "LAMP-6007",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299421",
        "toAssetId": "LAMP-5766",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299421",
        "toAssetId": "LAMP-5785",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299422",
        "toAssetId": "LAMP-6023",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299422",
        "toAssetId": "LAMP-5852",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299423",
        "toAssetId": "LAMP-6013",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299423",
        "toAssetId": "LAMP-5858",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299424",
        "toAssetId": "LAMP-6029",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299424",
        "toAssetId": "LAMP-5983",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299425",
        "toAssetId": "LAMP-5992",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299425",
        "toAssetId": "LAMP-5637",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299426",
        "toAssetId": "LAMP-6022",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299426",
        "toAssetId": "LAMP-6035",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299427",
        "toAssetId": "LAMP-5756",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299427",
        "toAssetId": "LAMP-5928",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299428",
        "toAssetId": "LAMP-6005",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299428",
        "toAssetId": "LAMP-5801",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299429",
        "toAssetId": "LAMP-5996",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299429",
        "toAssetId": "LAMP-5718",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299430",
        "toAssetId": "LAMP-5729",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299430",
        "toAssetId": "LAMP-5711",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299431",
        "toAssetId": "LAMP-5972",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299431",
        "toAssetId": "LAMP-5804",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299432",
        "toAssetId": "LAMP-5716",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299432",
        "toAssetId": "LAMP-5730",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299433",
        "toAssetId": "LAMP-5841",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299433",
        "toAssetId": "LAMP-5739",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299434",
        "toAssetId": "LAMP-5982",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299434",
        "toAssetId": "LAMP-5978",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299435",
        "toAssetId": "LAMP-6223",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299435",
        "toAssetId": "LAMP-5980",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299436",
        "toAssetId": "LAMP-6004",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299436",
        "toAssetId": "LAMP-6011",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299437",
        "toAssetId": "LAMP-5999",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299437",
        "toAssetId": "LAMP-5957",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299438",
        "toAssetId": "LAMP-6254",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299438",
        "toAssetId": "LAMP-5977",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299439",
        "toAssetId": "LAMP-6027",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299439",
        "toAssetId": "LAMP-6024",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299440",
        "toAssetId": "LAMP-6008",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299440",
        "toAssetId": "LAMP-6031",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299441",
        "toAssetId": "LAMP-5657",
        "status": "EXPLICIT"
      },
      {
        "fromAssetId": "B00299441",
        "toAssetId": "LAMP-5975",
        "status": "EXPLICIT"
      }
    ]
  },
  "layout": {
    "status": "REPRESENTATIVE",
    "northDeg": 0,
    "grid": {
      "rows": 2,
      "columns": 7
    },
    "cages": [
      {
        "cageIndex": 0,
        "assetId": "CAGE-01",
        "harnessAssetIds": [
          "B00298200",
          "B00299415"
        ]
      },
      {
        "cageIndex": 1,
        "assetId": "CAGE-02",
        "harnessAssetIds": [
          "B00299416",
          "B00299417"
        ]
      },
      {
        "cageIndex": 2,
        "assetId": "CAGE-03",
        "harnessAssetIds": [
          "B00299418",
          "B00299419"
        ]
      },
      {
        "cageIndex": 3,
        "assetId": "CAGE-04",
        "harnessAssetIds": [
          "B00299420",
          "B00299421"
        ]
      },
      {
        "cageIndex": 4,
        "assetId": "CAGE-05",
        "harnessAssetIds": [
          "B00299422",
          "B00299423"
        ]
      },
      {
        "cageIndex": 5,
        "assetId": "CAGE-06",
        "harnessAssetIds": [
          "B00299424",
          "B00299425"
        ]
      },
      {
        "cageIndex": 6,
        "assetId": "CAGE-07",
        "harnessAssetIds": [
          "B00299426",
          "B00299427"
        ]
      },
      {
        "cageIndex": 7,
        "assetId": "CAGE-08",
        "harnessAssetIds": [
          "B00299428",
          "B00299429"
        ]
      },
      {
        "cageIndex": 8,
        "assetId": "CAGE-09",
        "harnessAssetIds": [
          "B00299430",
          "B00299431"
        ]
      },
      {
        "cageIndex": 9,
        "assetId": "CAGE-10",
        "harnessAssetIds": [
          "B00299432",
          "B00299433"
        ]
      },
      {
        "cageIndex": 10,
        "assetId": "CAGE-11",
        "harnessAssetIds": [
          "B00299434",
          "B00299435"
        ]
      },
      {
        "cageIndex": 11,
        "assetId": "CAGE-12",
        "harnessAssetIds": [
          "B00299436",
          "B00299437"
        ]
      },
      {
        "cageIndex": 12,
        "assetId": "CAGE-13",
        "harnessAssetIds": [
          "B00299438",
          "B00299439"
        ]
      },
      {
        "cageIndex": 13,
        "assetId": "CAGE-14",
        "harnessAssetIds": [
          "B00299440",
          "B00299441"
        ]
      }
    ],
    "notes": "No se encontró layout pegado en el requerimiento; la grilla 2x7 y la distribución secuencial de dos arneses por jaula son inferidas."
  },
  "reconciliation": {
    "requestedRegularLamps": 56,
    "serializedRegularLamps": 56,
    "requestedDrivers": 56,
    "serializedDrivers": 56,
    "backupDrivers": 2,
    "backupLamps": 2
  },
  "dataQuality": [
    {
      "severity": "WARNING",
      "code": "TDX_MODEL_MISMATCH",
      "message": "El requerimiento registra 8× AX2.3 (0205052), mientras la entrega registra 8× AX2.2 con enchufe IP67 (0205051). La interfaz carga el estado entregado AX2.2."
    },
    {
      "severity": "WARNING",
      "code": "HARNESS_TYPE_MISMATCH",
      "message": "El requerimiento identifica B-2; la hoja ARNESES identifica B-1 y vincula una lámpara amarilla y una negra por arnés. La interfaz carga B-1."
    },
    {
      "severity": "WARNING",
      "code": "DELIVERY_COLOR_SUMMARY_MISMATCH",
      "message": "El resumen MATERIALES de entrega cuenta 28 rojas, pero ARNESES serializa 28 negras y 28 amarillas. Se prioriza la vinculación unitaria de ARNESES."
    },
    {
      "severity": "WARNING",
      "code": "DRIVER_LAMP_LINKS_MISSING",
      "message": "Los 56 drivers y 56 lámparas están serializados, pero los Excel no especifican la relación driver–lámpara."
    },
    {
      "severity": "INFO",
      "code": "LAYOUT_INFERRED",
      "message": "El requerimiento no contiene un layout pegado. Se genera una grilla representativa 2x7 y dos arneses por jaula para revisión."
    }
  ]
};
