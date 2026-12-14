"""Genera un PDF de guía con el diseño de Tu Empleado IA a partir de un JSON.

Uso: python3 tools/generar_pdf.py contenido.json salida.pdf

Formato del JSON:
{
  "titulo": "Recetas para vender en Navidad",
  "numero": "30",                       # número grande de la portada (opcional)
  "subtitulo": "30 recetas con costos y precios de venta",
  "temas": ["Natilla y buñuelos", "..."], # 3 a 6 viñetas de la portada
  "pie_portada": "Frase corta al pie de la portada",
  "intro": {"titulo": "Cómo usar esta guía", "parrafos": ["..."], "pasos": [["Título", "Detalle"], ...]},
  "secciones": [
    {"titulo": "Nombre de la sección", "subtitulo": "Una frase",
     "bloques": [
        {"tipo": "texto", "texto": "Párrafo. Se permite <b>negrita</b>."},
        {"tipo": "subtitulo", "texto": "Subtítulo"},
        {"tipo": "lista", "items": ["...", "..."]},
        {"tipo": "pasos", "items": [["Título", "Detalle"], ...]},
        {"tipo": "prompt", "titulo": "Nombre", "texto": "Prompt con [corchetes]"},
        {"tipo": "tabla", "encabezados": ["A", "B"], "filas": [["1", "2"]]},
        {"tipo": "consejo", "texto": "Consejo destacado"},
        {"tipo": "plantilla", "titulo": "Nombre", "texto": "Texto para copiar"}
     ]}
  ],
  "cierre": {"titulo": "...", "parrafos": ["..."]}
}
"""
import json
import re
import sys

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.pdfmetrics import registerFontFamily
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, Frame, KeepTogether, NextPageTemplate, PageBreak,
                                PageTemplate, Paragraph, Spacer, Table, TableStyle)

FONT_DIRS = ["/usr/share/fonts/truetype/google-fonts/", "/usr/share/fonts/truetype/poppins/"]


def _font(name):
    import os
    for d in FONT_DIRS:
        if os.path.exists(d + name):
            return d + name
    return None


if _font("Poppins-Regular.ttf"):
    pdfmetrics.registerFont(TTFont("P", _font("Poppins-Regular.ttf")))
    pdfmetrics.registerFont(TTFont("PM", _font("Poppins-Medium.ttf")))
    pdfmetrics.registerFont(TTFont("PB", _font("Poppins-Bold.ttf")))
    pdfmetrics.registerFont(TTFont("PL", _font("Poppins-Light.ttf")))
    registerFontFamily("P", normal="P", bold="PB", italic="P", boldItalic="PB")
    R, M, B, L = "P", "PM", "PB", "PL"
else:  # respaldo sin Poppins
    R, M, B, L = "Helvetica", "Helvetica-Bold", "Helvetica-Bold", "Helvetica"

NAVY = colors.HexColor("#0F172A")
ORANGE = colors.HexColor("#F97316")
SOFT = colors.HexColor("#FFF4EC")
GRAY = colors.HexColor("#475569")
LIGHT = colors.HexColor("#E2E8F0")
W, H = A4
CW = W - 40 * mm


def esc(t):
    t = str(t).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    t = re.sub(r"&lt;(/?b)&gt;", r"<\1>", t)  # permite <b>
    return t


def hl(t):
    return re.sub(r"\[([^\]]+)\]", r'<font name="%s" color="#EA580C">[\1]</font>' % M, esc(t))


def build(data, out):
    titulo = data["titulo"]

    def cover(c, d):
        c.saveState()
        c.setFillColor(NAVY); c.rect(0, 0, W, H, fill=1, stroke=0)
        c.setFillColor(ORANGE); c.rect(0, H - 14 * mm, W, 14 * mm, fill=1, stroke=0)
        c.setFillColor(ORANGE); c.circle(W - 10 * mm, 62 * mm, 48 * mm, fill=1, stroke=0)
        c.setFillColor(NAVY); c.circle(W - 10 * mm, 62 * mm, 34 * mm, fill=1, stroke=0)
        y = H - 120 * mm
        if data.get("numero"):
            c.setFillColor(ORANGE); c.setFont(B, 130); c.drawString(22 * mm, y, str(data["numero"]))
        # título con ajuste de línea
        size = 34 if len(titulo) <= 28 else 28
        c.setFillColor(colors.white); c.setFont(B, size)
        words, lines, cur = titulo.split(), [], ""
        for w_ in words:
            test = (cur + " " + w_).strip()
            if pdfmetrics.stringWidth(test, B, size) > W - 44 * mm:
                lines.append(cur); cur = w_
            else:
                cur = test
        lines.append(cur)
        ty = y - 24 * mm
        for ln in lines[:3]:
            c.drawString(22 * mm, ty, ln); ty -= size * 1.15
        c.setFont(L, 15); c.setFillColor(colors.HexColor("#CBD5E1"))
        c.drawString(22 * mm, ty - 4 * mm, data.get("subtitulo", "")[:70])
        c.setFont(M, 12)
        yy = ty - 22 * mm
        for s in data.get("temas", [])[:6]:
            c.setFillColor(ORANGE); c.circle(24 * mm, yy + 1.4 * mm, 1.6 * mm, fill=1, stroke=0)
            c.setFillColor(colors.white); c.drawString(29 * mm, yy, s[:60]); yy -= 8 * mm
        c.setFont(R, 10); c.setFillColor(colors.HexColor("#94A3B8"))
        c.drawString(22 * mm, 18 * mm, (data.get("pie_portada") or "Tu Empleado IA")[:95])
        c.restoreState()

    def divider(c, d):
        c.saveState()
        c.setFillColor(NAVY); c.rect(0, 0, W, H, fill=1, stroke=0)
        c.setFillColor(ORANGE); c.rect(0, 0, 10 * mm, H, fill=1, stroke=0)
        c.restoreState()

    def normal(c, d):
        c.saveState()
        c.setFillColor(ORANGE); c.rect(0, H - 4 * mm, W, 4 * mm, fill=1, stroke=0)
        c.setFont(M, 8.5); c.setFillColor(GRAY)
        c.drawString(20 * mm, 12 * mm, f"{titulo}  ·  Tu Empleado IA"[:90])
        c.drawRightString(W - 20 * mm, 12 * mm, str(d.page))
        c.setStrokeColor(LIGHT); c.line(20 * mm, 17 * mm, W - 20 * mm, 17 * mm)
        c.restoreState()

    doc = BaseDocTemplate(out, pagesize=A4, title=titulo, author="Tu Empleado IA")
    doc.addPageTemplates([
        PageTemplate("cover", [Frame(0, 0, W, H)], onPage=cover),
        PageTemplate("normal", [Frame(20 * mm, 22 * mm, CW, H - 40 * mm)], onPage=normal),
        PageTemplate("div", [Frame(28 * mm, 40 * mm, W - 50 * mm, H - 80 * mm)], onPage=divider),
    ])

    h1 = ParagraphStyle("h1", fontName=B, fontSize=22, leading=28, textColor=NAVY, spaceAfter=10)
    h2 = ParagraphStyle("h2", fontName=B, fontSize=14, leading=19, textColor=NAVY, spaceBefore=8, spaceAfter=6)
    body = ParagraphStyle("b", fontName=R, fontSize=11, leading=17, textColor=GRAY, spaceAfter=8)
    li = ParagraphStyle("li", parent=body, leftIndent=12, bulletIndent=0, spaceAfter=4)
    stt = ParagraphStyle("st", fontName=B, fontSize=11.5, leading=15, textColor=NAVY)
    divnum = ParagraphStyle("dn", fontName=B, fontSize=80, leading=86, textColor=ORANGE)
    divtit = ParagraphStyle("dt", fontName=B, fontSize=32, leading=38, textColor=colors.white, spaceBefore=6)
    divsub = ParagraphStyle("ds", fontName=L, fontSize=14, leading=21, textColor=colors.HexColor("#CBD5E1"), spaceBefore=14)
    bt = ParagraphStyle("bt", fontName=B, fontSize=11.5, leading=15, textColor=NAVY)
    bx = ParagraphStyle("bx", fontName=R, fontSize=10.3, leading=15.5, textColor=colors.HexColor("#1E293B"))
    th = ParagraphStyle("th", fontName=B, fontSize=9.5, leading=13, textColor=colors.white)
    td = ParagraphStyle("td", fontName=R, fontSize=9.5, leading=13, textColor=colors.HexColor("#1E293B"))
    endt = ParagraphStyle("et", fontName=B, fontSize=24, leading=30, textColor=NAVY, alignment=TA_CENTER, spaceAfter=14)
    endb = ParagraphStyle("eb", parent=body, alignment=TA_CENTER)

    def box(rows, bg=colors.HexColor("#F8FAFC")):
        t = Table([[r] for r in rows], colWidths=[CW])
        t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), bg), ("BOX", (0, 0), (-1, -1), 0.6, LIGHT),
                               ("LINEBEFORE", (0, 0), (0, -1), 3, ORANGE),
                               ("LEFTPADDING", (0, 0), (-1, -1), 11), ("RIGHTPADDING", (0, 0), (-1, -1), 11),
                               ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 7)]))
        return t

    def pasos(items):
        out_ = []
        for i, (t, d) in enumerate(items, 1):
            out_ += [box([Paragraph(f"{i}. {esc(t)}", stt), Paragraph(esc(d), body)], SOFT), Spacer(1, 7)]
        return out_

    story = [NextPageTemplate("normal"), PageBreak()]
    intro = data.get("intro") or {}
    if intro:
        story.append(Paragraph(esc(intro.get("titulo", "Cómo usar esta guía")), h1))
        story += [Paragraph(esc(p), body) for p in intro.get("parrafos", [])]
        story += pasos(intro.get("pasos", []))

    for si, sec in enumerate(data["secciones"], 1):
        story += [NextPageTemplate("div"), PageBreak(), Spacer(1, 60), Paragraph(f"{si:02d}", divnum),
                  Paragraph(esc(sec["titulo"]), divtit)]
        if sec.get("subtitulo"):
            story.append(Paragraph(esc(sec["subtitulo"]), divsub))
        story += [NextPageTemplate("normal"), PageBreak()]
        for b in sec.get("bloques", []):
            tp = b.get("tipo")
            if tp == "texto":
                story.append(Paragraph(esc(b["texto"]), body))
            elif tp == "subtitulo":
                story.append(Paragraph(esc(b["texto"]), h2))
            elif tp == "lista":
                story += [Paragraph(esc(x), li, bulletText="•") for x in b["items"]]
                story.append(Spacer(1, 6))
            elif tp == "pasos":
                story += pasos(b["items"])
            elif tp in ("prompt", "plantilla"):
                story.append(KeepTogether([Paragraph(esc(b.get("titulo", "")), bt), Spacer(1, 4),
                                           box([Paragraph(hl(b["texto"]).replace("\n", "<br/>"), bx)]), Spacer(1, 12)]))
            elif tp == "consejo":
                story += [box([Paragraph("<b>Consejo:</b> " + esc(b["texto"]), bx)], SOFT), Spacer(1, 10)]
            elif tp == "tabla":
                n = len(b["encabezados"])
                rows = [[Paragraph(esc(x), th) for x in b["encabezados"]]] + \
                       [[Paragraph(esc(x), td) for x in f[:n]] for f in b["filas"]]
                t = Table(rows, colWidths=[CW / n] * n, repeatRows=1)
                t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, 0), NAVY),
                                       ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F8FAFC")]),
                                       ("GRID", (0, 0), (-1, -1), 0.5, LIGHT), ("VALIGN", (0, 0), (-1, -1), "TOP"),
                                       ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5)]))
                story += [t, Spacer(1, 12)]

    cierre = data.get("cierre") or {}
    if cierre:
        story += [PageBreak(), Spacer(1, 160), Paragraph(esc(cierre.get("titulo", "")), endt)]
        story += [Paragraph(esc(p), endb) for p in cierre.get("parrafos", [])]

    doc.build(story)


if __name__ == "__main__":
    with open(sys.argv[1], encoding="utf-8") as f:
        data = json.load(f)
    build(data, sys.argv[2])
    from pypdf import PdfReader
    print(f"PDF generado: {sys.argv[2]} ({len(PdfReader(sys.argv[2]).pages)} páginas)")
