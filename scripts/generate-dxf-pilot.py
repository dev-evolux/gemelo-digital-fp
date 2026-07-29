#!/usr/bin/env python3
"""Genera un DXF ASCII autocontenido para probar la importación EVOLUX."""

from pathlib import Path

import ezdxf


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "data" / "cad" / "piloto-dos-jaulas-evx.dxf"
ATTRIBUTES = [
    "TIPO_COMPONENTE",
    "EVX_ID",
    "MODELO",
    "ID_JAULA",
    "ID_ARNES",
    "TIPO_ARNES",
    "ETIQUETA_ACTIVO",
]


def ensure_layer(document, name, color):
    if name not in document.layers:
        document.layers.add(name, color=color)


def add_attribute_definitions(block):
    for index, tag in enumerate(ATTRIBUTES):
        block.add_attdef(
            tag,
            insert=(0, -0.35 * index),
            height=0.18,
            dxfattribs={"flags": 1},  # invisible: metadato, no rotulación gráfica
        )


def add_rectangle(block, width, height):
    block.add_lwpolyline([(0, 0), (width, 0), (width, height), (0, height)], close=True)


def make_blocks(document):
    cage = document.blocks.new("EVX_JAULA_40X40", base_point=(0, 0))
    add_rectangle(cage, 40, 40)
    add_attribute_definitions(cage)

    for name, width, height in [
        ("EVX_TP", 4.0, 2.5),
        ("EVX_TDX_AX21", 3.5, 2.0),
        ("EVX_TDA_JX4", 3.5, 2.0),
        ("EVX_CAJA_DRIVERS_JX2", 3.5, 2.0),
    ]:
        block = document.blocks.new(name, base_point=(0, 0))
        add_rectangle(block, width, height)
        add_attribute_definitions(block)

    harness = document.blocks.new("EVX_ARNES_B_1", base_point=(0, 0))
    harness.add_lwpolyline([(0, 0), (40, 0), (40, 2.5), (0, 2.5)], close=True)
    harness.add_circle((12, 1.25), radius=0.5)
    harness.add_circle((28, 1.25), radius=0.5)
    add_attribute_definitions(harness)


def insert(modelspace, name, location, layer, attributes):
    reference = modelspace.add_blockref(name, location, dxfattribs={"layer": layer})
    reference.add_auto_attribs(attributes)
    return reference


def main():
    document = ezdxf.new("R2013", setup=True)
    document.header["$INSUNITS"] = 6  # metros
    for layer, color in [
        ("EVX_JAULAS", 5),
        ("EVX_TP", 2),
        ("EVX_TDX", 4),
        ("EVX_TDA", 3),
        ("EVX_DB", 30),
        ("EVX_ARNESES", 6),
        ("EVX_CON_TP_TDX", 1),
        ("EVX_CON_TDX_TDA", 5),
        ("EVX_CON_TDX_DB", 3),
        ("EVX_CON_DB_AS", 6),
    ]:
        ensure_layer(document, layer, color)
    make_blocks(document)
    modelspace = document.modelspace()

    insert(modelspace, "EVX_JAULA_40X40", (0, 0), "EVX_JAULAS", {"TIPO_COMPONENTE": "JAULA", "ID_JAULA": "101"})
    insert(modelspace, "EVX_JAULA_40X40", (50, 0), "EVX_JAULAS", {"TIPO_COMPONENTE": "JAULA", "ID_JAULA": "102"})
    insert(modelspace, "EVX_ARNES_B_1", (0, 13.3), "EVX_ARNESES", {"TIPO_COMPONENTE": "ARNES", "TIPO_ARNES": "B-1", "ID_ARNES": "AS-PILOTO-01", "ID_JAULA": "101"})
    insert(modelspace, "EVX_ARNES_B_1", (0, 26.7), "EVX_ARNESES", {"TIPO_COMPONENTE": "ARNES", "TIPO_ARNES": "B-1", "ID_ARNES": "AS-PILOTO-02", "ID_JAULA": "101"})
    insert(modelspace, "EVX_TP", (-12, 53), "EVX_TP", {"TIPO_COMPONENTE": "TP", "EVX_ID": "0205008", "MODELO": "TP 1X80A", "ETIQUETA_ACTIVO": "TP-PILOTO"})
    insert(modelspace, "EVX_TDX_AX21", (0, 53), "EVX_TDX", {"TIPO_COMPONENTE": "TDX", "EVX_ID": "0205047", "MODELO": "AX2.1", "ETIQUETA_ACTIVO": "TDX-PILOTO"})
    insert(modelspace, "EVX_TDA_JX4", (16, 53), "EVX_TDA", {"TIPO_COMPONENTE": "TDA", "EVX_ID": "0205013", "MODELO": "JX4", "ETIQUETA_ACTIVO": "TDA-PILOTO"})
    insert(modelspace, "EVX_CAJA_DRIVERS_JX2", (31, 53), "EVX_DB", {"TIPO_COMPONENTE": "DRIVERBOX", "MODELO": "8JX2", "ETIQUETA_ACTIVO": "DB-PILOTO"})

    # En el piloto los extremos coinciden con los puntos de inserción. Así la
    # topología se valida sin introducir todavía puertos geométricos por bloque.
    modelspace.add_line((-12, 53), (0, 53), dxfattribs={"layer": "EVX_CON_TP_TDX"})
    modelspace.add_line((0, 53), (16, 53), dxfattribs={"layer": "EVX_CON_TDX_TDA"})
    modelspace.add_line((0, 53), (31, 53), dxfattribs={"layer": "EVX_CON_TDX_DB"})
    modelspace.add_line((31, 53), (0, 26.7), dxfattribs={"layer": "EVX_CON_DB_AS"})

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    document.saveas(OUTPUT)
    print(f"OK · DXF piloto generado en {OUTPUT}")


if __name__ == "__main__":
    main()
