#!/usr/bin/env python3
"""Convierte un DXF EVOLUX a cad-manifest 2.0.0.

Este adaptador es deliberadamente independiente del motor de reconocimiento: sólo
extrae entidades CAD y normaliza coordenadas, bloques, atributos y conexiones.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import sys
import uuid
from pathlib import Path
from typing import Any, Iterable

try:
    import ezdxf
    from ezdxf import bbox
except ImportError as exc:  # pragma: no cover - mensaje operativo
    raise SystemExit(
        "Falta ezdxf. Ejecuta: .venv/bin/pip install -r backend/cad/requirements.txt"
    ) from exc


SCHEMA_VERSION = "2.0.0"
UNIT_CODES = {1: "IN", 2: "FT", 4: "MM", 5: "CM", 6: "M"}
SUPPORTED_CONNECTION_ENTITIES = {"LINE", "LWPOLYLINE", "POLYLINE"}


def point(value: Any) -> dict[str, float]:
    return {
        "x": float(value.x),
        "y": float(value.y),
        "z": float(getattr(value, "z", 0.0)),
    }


def entity_bounds(entity: Any) -> dict[str, float] | None:
    subjects = [entity]
    if entity.dxftype() == "INSERT":
        try:
            # Los atributos identifican el activo, pero no forman parte de su
            # geometría física. Incluirlos desplaza artificialmente el centro.
            subjects = [
                item
                for item in entity.virtual_entities()
                if item.dxftype() not in {"ATTDEF", "ATTRIB", "TEXT", "MTEXT"}
            ]
        except Exception:
            subjects = [entity]
    try:
        extent = bbox.extents(subjects, fast=True)
    except Exception:
        return None
    if not extent.has_data:
        return None
    return {
        "minX": float(extent.extmin.x),
        "minY": float(extent.extmin.y),
        "maxX": float(extent.extmax.x),
        "maxY": float(extent.extmax.y),
    }


def insert_attributes(insert: Any, document: Any) -> dict[str, str]:
    attributes = {
        str(attrib.dxf.tag).strip().upper(): str(attrib.dxf.text).strip()
        for attrib in insert.attribs
        if str(attrib.dxf.tag).strip()
    }
    try:
        definition = document.blocks.get(insert.dxf.name)
    except Exception:
        definition = None
    if definition is not None:
        for attdef in definition.query("ATTDEF"):
            tag = str(attdef.dxf.tag).strip().upper()
            if tag and tag not in attributes:
                attributes[tag] = str(attdef.dxf.text).strip()
    return attributes


def insert_record(insert: Any, document: Any, suffix: str = "") -> dict[str, Any]:
    location = insert.dxf.insert
    record: dict[str, Any] = {
        "handle": f"{insert.dxf.handle or 'SIN_HANDLE'}{suffix}",
        "type": "INSERT",
        "layer": str(insert.dxf.layer or "SIN_CAPA"),
        "blockName": str(insert.dxf.name),
        "position": point(location),
        "rotation": float(insert.dxf.get("rotation", 0.0)),
        "scale": {
            "x": float(insert.dxf.get("xscale", 1.0)),
            "y": float(insert.dxf.get("yscale", 1.0)),
            "z": float(insert.dxf.get("zscale", 1.0)),
        },
        "attributes": insert_attributes(insert, document),
    }
    bounds = entity_bounds(insert)
    if bounds:
        record["bbox"] = bounds
    return record


def insert_records(insert: Any, document: Any) -> Iterable[dict[str, Any]]:
    if int(getattr(insert, "mcount", 1)) <= 1:
        yield insert_record(insert, document)
        return
    for index, virtual_insert in enumerate(insert.multi_insert(), start=1):
        yield insert_record(virtual_insert, document, suffix=f"-{index}")


def connection_points(entity: Any) -> list[dict[str, float]]:
    kind = entity.dxftype()
    if kind == "LINE":
        return [point(entity.dxf.start), point(entity.dxf.end)]
    if kind == "LWPOLYLINE":
        return [point(vertex) for vertex in entity.vertices_in_wcs()]
    if kind == "POLYLINE":
        return [point(vertex.dxf.location) for vertex in entity.vertices]
    return []


def connection_record(entity: Any) -> dict[str, Any] | None:
    points = connection_points(entity)
    if len(points) < 2:
        return None
    return {
        "handle": str(entity.dxf.handle or "SIN_HANDLE"),
        "type": entity.dxftype(),
        "layer": str(entity.dxf.layer or "SIN_CAPA"),
        "points": points,
        "closed": bool(getattr(entity, "closed", False)),
        "attributes": {},
    }


def combined_bounds(entities: list[dict[str, Any]]) -> dict[str, float]:
    coordinates: list[tuple[float, float]] = []
    for entity in entities:
        if "position" in entity:
            coordinates.append((entity["position"]["x"], entity["position"]["y"]))
        for item in entity.get("points", []):
            coordinates.append((item["x"], item["y"]))
        if "bbox" in entity:
            coordinates.extend(
                [
                    (entity["bbox"]["minX"], entity["bbox"]["minY"]),
                    (entity["bbox"]["maxX"], entity["bbox"]["maxY"]),
                ]
            )
    if not coordinates:
        return {"minX": 0, "minY": 0, "maxX": 1, "maxY": 1}
    return {
        "minX": min(item[0] for item in coordinates),
        "minY": min(item[1] for item in coordinates),
        "maxX": max(item[0] for item in coordinates),
        "maxY": max(item[1] for item in coordinates),
    }


def extract_manifest(source: Path, units_override: str | None = None) -> dict[str, Any]:
    raw = source.read_bytes()
    document = ezdxf.readfile(source)
    entities: list[dict[str, Any]] = []
    for entity in document.modelspace():
        kind = entity.dxftype()
        if kind == "INSERT":
            entities.extend(insert_records(entity, document))
        elif kind in SUPPORTED_CONNECTION_ENTITIES:
            record = connection_record(entity)
            if record:
                entities.append(record)
    if not entities:
        raise ValueError("El DXF no contiene INSERT, LINE, LWPOLYLINE o POLYLINE utilizables")
    unit_code = int(document.header.get("$INSUNITS", 0) or 0)
    units = (units_override or UNIT_CODES.get(unit_code) or "M").upper()
    return {
        "schemaVersion": SCHEMA_VERSION,
        "document": {
            "id": f"dxf-{uuid.uuid4()}",
            "fileName": source.name,
            "sha256": hashlib.sha256(raw).hexdigest(),
            "sourceFormat": "DXF",
            "units": units,
            "dxfVersion": str(document.dxfversion),
            "insunitsCode": unit_code,
            "bounds": combined_bounds(entities),
        },
        "entities": entities,
        "importSummary": {
            "components": sum(item["type"] == "INSERT" for item in entities),
            "connections": sum(item["type"] != "INSERT" for item in entities),
            "discardedRows": 0,
        },
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Extrae un manifiesto EVOLUX desde DXF")
    parser.add_argument("source", type=Path, help="DXF de entrada")
    parser.add_argument("-o", "--output", type=Path, help="JSON de salida; stdout si se omite")
    parser.add_argument("--units", choices=["MM", "CM", "M"], help="Sobrescribe $INSUNITS")
    args = parser.parse_args()
    try:
        manifest = extract_manifest(args.source, args.units)
    except Exception as exc:
        print(f"ERROR DXF: {exc}", file=sys.stderr)
        return 2
    serialized = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(serialized, encoding="utf-8")
        print(
            f"OK · {manifest['importSummary']['components']} componentes · "
            f"{manifest['importSummary']['connections']} conexiones · {args.output}"
        )
    else:
        print(serialized, end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
