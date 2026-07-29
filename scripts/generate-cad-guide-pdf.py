#!/usr/bin/env python3
"""Genera el manual PDF verificable a partir de la guía Markdown CAD EVX."""

from __future__ import annotations

import html
import re
import sys
from pathlib import Path

from reportlab.graphics.shapes import Drawing, Line, Polygon, Rect, String
from reportlab.lib import colors
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    CondPageBreak,
    KeepTogether,
    ListFlowable,
    ListItem,
    LongTable,
    PageBreak,
    Paragraph,
    Preformatted,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "docs" / "guia-operativa-autocad-evx.md"
OUTPUT = ROOT / "output" / "pdf" / "guia-operativa-autocad-evx.pdf"

INK = HexColor("#111827")
SLATE = HexColor("#475569")
LIGHT = HexColor("#F4F6F8")
LINE_COLOR = HexColor("#CBD5E1")
YELLOW = HexColor("#FFD84D")
YELLOW_DARK = HexColor("#B66A00")
BLUE = HexColor("#2563EB")
GREEN = HexColor("#15803D")
PURPLE = HexColor("#7C3AED")
COPPER = HexColor("#B87333")
TEAL = HexColor("#0F766E")


def register_fonts() -> tuple[str, str, str]:
    regular = Path("/System/Library/Fonts/Supplemental/Arial.ttf")
    bold = Path("/System/Library/Fonts/Supplemental/Arial Bold.ttf")
    italic = Path("/System/Library/Fonts/Supplemental/Arial Italic.ttf")
    if regular.exists() and bold.exists():
        pdfmetrics.registerFont(TTFont("EVXArial", str(regular)))
        pdfmetrics.registerFont(TTFont("EVXArial-Bold", str(bold)))
        if italic.exists():
            pdfmetrics.registerFont(TTFont("EVXArial-Italic", str(italic)))
        else:
            pdfmetrics.registerFont(TTFont("EVXArial-Italic", str(regular)))
        pdfmetrics.registerFontFamily(
            "EVXArial",
            normal="EVXArial",
            bold="EVXArial-Bold",
            italic="EVXArial-Italic",
            boldItalic="EVXArial-Bold",
        )
        return "EVXArial", "EVXArial-Bold", "EVXArial-Italic"
    return "Helvetica", "Helvetica-Bold", "Helvetica-Oblique"


FONT, FONT_BOLD, FONT_ITALIC = register_fonts()


def normalize(value: str) -> str:
    return (
        value.replace("\u2011", "-")
        .replace("\u2013", "-")
        .replace("\u2014", "-")
        .replace("\u2192", "->")
        .replace("\u00d7", "x")
        .replace("\u00b7", "·")
    )


def inline_markup(value: str) -> str:
    value = normalize(value.strip())
    value = html.escape(value, quote=False)
    value = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r"<u>\1</u>", value)
    value = re.sub(r"`([^`]+)`", r'<font name="%s" color="#0F766E">\1</font>' % FONT_BOLD, value)
    value = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", value)
    return value


styles = getSampleStyleSheet()
BODY = ParagraphStyle(
    "EVXBody",
    parent=styles["BodyText"],
    fontName=FONT,
    fontSize=9.2,
    leading=13.4,
    textColor=INK,
    spaceAfter=7,
    alignment=TA_LEFT,
    allowWidows=0,
    allowOrphans=0,
)
H1 = ParagraphStyle(
    "EVXH1",
    parent=BODY,
    fontName=FONT_BOLD,
    fontSize=17,
    leading=20,
    textColor=INK,
    spaceBefore=2,
    spaceAfter=10,
    keepWithNext=True,
)
H2 = ParagraphStyle(
    "EVXH2",
    parent=BODY,
    fontName=FONT_BOLD,
    fontSize=12.2,
    leading=15,
    textColor=YELLOW_DARK,
    spaceBefore=13,
    spaceAfter=6,
    keepWithNext=True,
)
SMALL = ParagraphStyle(
    "EVXSmall",
    parent=BODY,
    fontSize=7.5,
    leading=9.6,
    textColor=SLATE,
    spaceAfter=0,
)
TABLE_TEXT = ParagraphStyle(
    "EVXTableText",
    parent=BODY,
    fontSize=7.2,
    leading=9.1,
    spaceAfter=0,
)
TABLE_HEAD = ParagraphStyle(
    "EVXTableHead",
    parent=TABLE_TEXT,
    fontName=FONT_BOLD,
    textColor=colors.white,
)
CODE = ParagraphStyle(
    "EVXCode",
    parent=BODY,
    fontName="Courier",
    fontSize=7.5,
    leading=10,
    backColor=HexColor("#F1F5F9"),
    borderColor=LINE_COLOR,
    borderWidth=0.5,
    borderPadding=7,
    spaceBefore=4,
    spaceAfter=8,
)


def title_banner() -> Drawing:
    width, height = 170 * mm, 62 * mm
    d = Drawing(width, height)
    d.add(Rect(0, 0, width, height, rx=10, ry=10, fillColor=INK, strokeColor=INK))
    d.add(String(12 * mm, 43 * mm, "EVOLUX", fontName=FONT_BOLD, fontSize=29, fillColor=colors.white))
    d.add(
        Polygon(
            [151 * mm, 51 * mm, 157 * mm, 40 * mm, 151 * mm, 29 * mm, 145 * mm, 40 * mm],
            fillColor=YELLOW,
            strokeColor=YELLOW,
        )
    )
    d.add(String(12 * mm, 26 * mm, "GUIA OPERATIVA CAD", fontName=FONT_BOLD, fontSize=16, fillColor=YELLOW))
    d.add(String(12 * mm, 16 * mm, "AUTOCAD -> CSV -> MODELO EVOLUX", fontName=FONT_BOLD, fontSize=11, fillColor=colors.white))
    d.add(String(12 * mm, 7 * mm, "Piloto de reconocimiento CAD asistido V2", fontName=FONT, fontSize=8.4, fillColor=HexColor("#CBD5E1")))
    return d


def arrow(d: Drawing, x1: float, y1: float, x2: float, y2: float, color=SLATE) -> None:
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=1.4))
    angle = 4
    d.add(Polygon([x2, y2, x2 - angle, y2 + 2.4, x2 - angle, y2 - 2.4], fillColor=color, strokeColor=color))


def node(d: Drawing, x: float, y: float, w: float, h: float, label: str, fill=colors.white, stroke=BLUE) -> None:
    d.add(Rect(x, y, w, h, rx=5, ry=5, fillColor=fill, strokeColor=stroke, strokeWidth=1.2))
    lines = label.split("\n")
    baseline = y + h / 2 + (len(lines) - 1) * 4
    for idx, line in enumerate(lines):
        d.add(String(x + w / 2, baseline - idx * 9, line, textAnchor="middle", fontName=FONT_BOLD, fontSize=6.8, fillColor=INK))


def workflow_diagram() -> Drawing:
    d = Drawing(170 * mm, 62 * mm)
    labels = [
        "DWG DEL\nCENTRO",
        "BLOQUES\nINSERT EVX",
        "LINEAS\nEVX_CON_*",
        "EXPORTAR\nCSV",
        "MODELO EVX\nCSV",
        "IMPORTAR\nEN WEB",
        "LAYOUT\nPRELIMINAR",
        "AJUSTE Y\nRESUMEN",
    ]
    fills = [LIGHT, LIGHT, LIGHT, YELLOW, YELLOW, HexColor("#DBEAFE"), HexColor("#DCFCE7"), HexColor("#F3E8FF")]
    w, h, gap = 35 * mm, 14 * mm, 7 * mm
    positions = []
    for row in range(2):
        for col in range(4):
            x = col * (w + gap)
            y = 39 * mm if row == 0 else 6 * mm
            positions.append((x, y))
    for idx, ((x, y), label, fill) in enumerate(zip(positions, labels, fills)):
        node(d, x, y, w, h, label, fill=fill, stroke=BLUE if idx < 5 else GREEN)
    for idx in range(3):
        x, y = positions[idx]
        x2, y2 = positions[idx + 1]
        arrow(d, x + w, y + h / 2, x2, y2 + h / 2)
    arrow(d, positions[3][0] + w / 2, positions[3][1], positions[4][0] + w / 2, positions[4][1] + h)
    for idx in range(4, 7):
        x, y = positions[idx]
        x2, y2 = positions[idx + 1]
        arrow(d, x + w, y + h / 2, x2, y2 + h / 2)
    return d


def connections_diagram() -> Drawing:
    d = Drawing(170 * mm, 60 * mm)
    node(d, 3 * mm, 35 * mm, 24 * mm, 13 * mm, "TP", HexColor("#FEF3C7"), YELLOW_DARK)
    node(d, 42 * mm, 35 * mm, 24 * mm, 13 * mm, "TDX", HexColor("#DBEAFE"), BLUE)
    node(d, 83 * mm, 35 * mm, 24 * mm, 13 * mm, "TDX", HexColor("#DBEAFE"), BLUE)
    node(d, 140 * mm, 43 * mm, 27 * mm, 12 * mm, "TDA", HexColor("#DCFCE7"), GREEN)
    node(d, 140 * mm, 25 * mm, 27 * mm, 12 * mm, "DRIVERBOX", HexColor("#FFEDD5"), COPPER)
    node(d, 140 * mm, 7 * mm, 27 * mm, 12 * mm, "ESTIMADOR", HexColor("#F3E8FF"), PURPLE)
    arrow(d, 27 * mm, 41.5 * mm, 42 * mm, 41.5 * mm, YELLOW_DARK)
    arrow(d, 66 * mm, 41.5 * mm, 83 * mm, 41.5 * mm, BLUE)
    arrow(d, 107 * mm, 41.5 * mm, 140 * mm, 49 * mm, GREEN)
    arrow(d, 107 * mm, 41.5 * mm, 140 * mm, 31 * mm, COPPER)
    arrow(d, 107 * mm, 41.5 * mm, 140 * mm, 13 * mm, PURPLE)
    labels = [
        (34.5 * mm, 47 * mm, "NW36 / NW23"),
        (74.5 * mm, 47 * mm, "NW36 / NW23"),
        (121 * mm, 52 * mm, "NW36 / NW17"),
        (121 * mm, 31 * mm, "NW17"),
        (121 * mm, 14 * mm, "NW12"),
    ]
    for x, y, label in labels:
        d.add(String(x, y, label, textAnchor="middle", fontName=FONT_BOLD, fontSize=6.3, fillColor=SLATE))
    return d


def column_widths(rows: list[list[str]], available: float) -> list[float]:
    columns = max(len(row) for row in rows)
    lengths = []
    for idx in range(columns):
        values = [len(re.sub(r"<[^>]+>", "", row[idx])) if idx < len(row) else 0 for row in rows]
        lengths.append(max(8, min(44, max(values, default=8))))
    total = sum(lengths)
    widths = [available * value / total for value in lengths]
    minimum = 22 * mm if columns <= 4 else 14 * mm
    widths = [max(minimum, width) for width in widths]
    scale = available / sum(widths)
    return [width * scale for width in widths]


def make_table(raw_rows: list[list[str]], available: float) -> LongTable:
    rows: list[list[Paragraph]] = []
    for row_idx, raw in enumerate(raw_rows):
        style = TABLE_HEAD if row_idx == 0 else TABLE_TEXT
        rows.append([Paragraph(inline_markup(cell), style) for cell in raw])
    table = LongTable(rows, colWidths=column_widths(raw_rows, available), repeatRows=1, hAlign="LEFT")
    commands = [
        ("BACKGROUND", (0, 0), (-1, 0), INK),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.35, LINE_COLOR),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]
    for idx in range(1, len(rows)):
        if idx % 2 == 0:
            commands.append(("BACKGROUND", (0, idx), (-1, idx), LIGHT))
    table.setStyle(TableStyle(commands))
    return table


def parse_markdown(source: str, available: float) -> list:
    lines = normalize(source).splitlines()
    story: list = []
    paragraph: list[str] = []
    list_items: list[tuple[bool, str]] = []
    diagram_index = 0
    index = 0

    def flush_paragraph() -> None:
        nonlocal paragraph
        if paragraph:
            text = " ".join(part.strip() for part in paragraph)
            story.append(KeepTogether([Paragraph(inline_markup(text), BODY)]))
            paragraph = []

    def flush_list() -> None:
        nonlocal list_items
        if not list_items:
            return
        ordered = list_items[0][0]
        items = [ListItem(Paragraph(inline_markup(text), BODY), leftIndent=4) for _, text in list_items]
        story.append(
            KeepTogether([ListFlowable(
                items,
                bulletType="1" if ordered else "bullet",
                start="1",
                leftIndent=18,
                bulletFontName=FONT_BOLD,
                bulletFontSize=8,
                spaceAfter=7,
            )])
        )
        list_items = []

    while index < len(lines):
        line = lines[index]
        stripped = line.strip()
        if stripped.startswith("```"):
            flush_paragraph()
            flush_list()
            language = stripped[3:].strip().lower()
            block: list[str] = []
            index += 1
            while index < len(lines) and not lines[index].strip().startswith("```"):
                block.append(lines[index])
                index += 1
            if language == "mermaid":
                story.append(Spacer(1, 3))
                story.append(workflow_diagram() if diagram_index == 0 else connections_diagram())
                story.append(Spacer(1, 6))
                diagram_index += 1
            else:
                story.append(KeepTogether([Preformatted("\n".join(block), CODE)]))
        elif stripped.startswith("| ") and index + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|$", lines[index + 1].strip()):
            flush_paragraph()
            flush_list()
            table_lines = [stripped]
            index += 2
            while index < len(lines) and lines[index].strip().startswith("|"):
                table_lines.append(lines[index].strip())
                index += 1
            index -= 1
            raw_rows = [[cell.strip() for cell in row.strip("|").split("|")] for row in table_lines]
            story.append(CondPageBreak(35 * mm))
            story.append(KeepTogether([make_table(raw_rows, available)]))
            story.append(Spacer(1, 7))
        elif stripped.startswith("## "):
            flush_paragraph()
            flush_list()
            heading = stripped[3:]
            if heading == "CONTROL DE CALIDAD ANTES DE IMPORTAR":
                story.append(PageBreak())
            story.append(Paragraph(inline_markup(heading), H2))
        elif stripped.startswith("# "):
            flush_paragraph()
            flush_list()
        elif re.match(r"^\d+\.\s+", stripped):
            flush_paragraph()
            list_items.append((True, re.sub(r"^\d+\.\s+", "", stripped)))
        elif re.match(r"^-\s+", stripped):
            flush_paragraph()
            list_items.append((False, re.sub(r"^-\s+", "", stripped)))
        elif not stripped:
            flush_paragraph()
            flush_list()
        elif stripped.startswith("**Versión") or stripped.startswith("**Flujo") or stripped.startswith("**Objetivo"):
            flush_paragraph()
        else:
            if list_items:
                flush_list()
            paragraph.append(stripped)
        index += 1
    flush_paragraph()
    flush_list()
    return story


def decorate_page(canvas, doc) -> None:
    canvas.saveState()
    page = canvas.getPageNumber()
    if page > 1:
        canvas.setStrokeColor(LINE_COLOR)
        canvas.setLineWidth(0.6)
        canvas.line(20 * mm, A4[1] - 14 * mm, A4[0] - 20 * mm, A4[1] - 14 * mm)
        canvas.setFont(FONT_BOLD, 7.2)
        canvas.setFillColor(INK)
        canvas.drawString(20 * mm, A4[1] - 10.5 * mm, "EVOLUX · GUIA OPERATIVA CAD")
        canvas.setFillColor(YELLOW_DARK)
        canvas.drawRightString(A4[0] - 20 * mm, A4[1] - 10.5 * mm, "RECONOCIMIENTO ASISTIDO V2")
    canvas.setStrokeColor(LINE_COLOR)
    canvas.line(20 * mm, 13 * mm, A4[0] - 20 * mm, 13 * mm)
    canvas.setFont(FONT, 7)
    canvas.setFillColor(SLATE)
    canvas.drawString(20 * mm, 8.5 * mm, "Documento operativo · Proyecto de fotoperiodo")
    canvas.drawRightString(A4[0] - 20 * mm, 8.5 * mm, f"Pagina {page}")
    canvas.restoreState()


def build_pdf() -> Path:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    available = A4[0] - 40 * mm
    document = SimpleDocTemplate(
        str(OUTPUT),
        pagesize=A4,
        rightMargin=20 * mm,
        leftMargin=20 * mm,
        topMargin=20 * mm,
        bottomMargin=19 * mm,
        title="Guía operativa AutoCAD a modelo Evolux",
        author="EVOLUX",
        subject="Comandos, bloques, conexiones y exportación CSV del piloto CAD",
    )
    source = SOURCE.read_text(encoding="utf-8")
    story = [
        Spacer(1, 15 * mm),
        title_banner(),
        Spacer(1, 13 * mm),
        Paragraph("MANUAL DE TRABAJO PARA EL PILOTO", H1),
        Paragraph(
            "Convenciones para construir un layout estructurado en AutoCAD, exportarlo como CSV y convertirlo en un modelo preliminar ajustable dentro de la interfaz EVOLUX.",
            ParagraphStyle("Lead", parent=BODY, fontSize=11.5, leading=16, textColor=SLATE, spaceAfter=12),
        ),
        Table(
            [
                [Paragraph("VERSION", TABLE_HEAD), Paragraph("ALCANCE", TABLE_HEAD), Paragraph("SALIDA", TABLE_HEAD)],
                [Paragraph("1.1", TABLE_TEXT), Paragraph("Reconocimiento CAD asistido V2", TABLE_TEXT), Paragraph("Layout, inventario y grafo preliminar", TABLE_TEXT)],
            ],
            colWidths=[28 * mm, 72 * mm, 70 * mm],
            style=TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), INK),
                    ("GRID", (0, 0), (-1, -1), 0.4, LINE_COLOR),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 6),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                    ("TOPPADDING", (0, 0), (-1, -1), 6),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                ]
            ),
        ),
        Spacer(1, 13 * mm),
        Paragraph(
            "PRINCIPIO OPERATIVO",
            ParagraphStyle("CalloutTitle", parent=SMALL, fontName=FONT_BOLD, textColor=YELLOW_DARK, spaceAfter=4),
        ),
        Paragraph(
            "La geometría del DWG funciona como respaldo visual; la extracción automática depende de bloques INSERT y conexiones LINE o LWPOLYLINE ubicadas en capas EVX controladas.",
            ParagraphStyle(
                "Callout",
                parent=BODY,
                backColor=HexColor("#FFF8D6"),
                borderColor=YELLOW,
                borderWidth=1,
                borderPadding=9,
                fontSize=10,
                leading=14,
            ),
        ),
        PageBreak(),
    ]
    story.extend(parse_markdown(source, available))
    document.build(story, onFirstPage=decorate_page, onLaterPages=decorate_page)
    return OUTPUT


if __name__ == "__main__":
    result = build_pdf()
    print(result)
