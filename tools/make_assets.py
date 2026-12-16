#!/usr/bin/env python3
"""Gera assets/logo.svg, assets/print.png e assets/demo.gif do ARA 961.

Print e GIF desenhados com PIL: a oficina do exoesqueleto — armadura
articulada no manequim sobre cavalete, pistões cromados, parede de
pegboard, faixa zebrada e prancheta com o veredito da simulação.
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(RAIZ, "assets")

GRAFITE = (58, 63, 70)
GRAFITE_ESCURO = (27, 29, 33)
LARANJA = (232, 106, 23)
LATAO = (201, 162, 39)
CREME = (242, 234, 216)
MADEIRA = (93, 76, 54)
MANEQUIM = (217, 200, 168)
CROMO = (232, 237, 242)
AMARELO = (247, 209, 84)


def fonte(tamanho, negrito=False):
    nomes = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if negrito
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf" if negrito
        else "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
    ]
    for nome in nomes:
        if os.path.exists(nome):
            return ImageFont.truetype(nome, tamanho)
    return ImageFont.load_default()


def logo():
    svg = """<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
  <rect width="240" height="240" rx="28" fill="#2b2e33"/>
  <rect width="240" height="16" fill="#e86a17"/>
  <circle cx="120" cy="52" r="24" fill="#d9c8a8"/>
  <path d="M96 50 a24 24 0 0 1 48 0 l0 6 -48 0Z" fill="#3a3f46"/>
  <path d="M82 84 Q120 72 158 84 L166 148 Q120 162 74 148Z" fill="#4a5058" stroke="#14161a" stroke-width="5"/>
  <path d="M80 112 Q120 102 162 112" stroke="#e86a17" stroke-width="7" fill="none"/>
  <circle cx="120" cy="128" r="11" fill="#14161a" stroke="#c9a227" stroke-width="4"/>
  <circle cx="120" cy="128" r="4" fill="#ff8b3d"/>
  <circle cx="162" cy="92" r="12" fill="#14161a" stroke="#c9a227" stroke-width="4"/>
  <path d="M162 92 L196 132" stroke="#4a5058" stroke-width="18" stroke-linecap="round"/>
  <path d="M150 112 L178 142" stroke="#14161a" stroke-width="8" stroke-linecap="round"/>
  <path d="M168 130 L186 148" stroke="#e8edf2" stroke-width="5" stroke-linecap="round"/>
  <circle cx="196" cy="132" r="10" fill="#14161a" stroke="#c9a227" stroke-width="4"/>
  <path d="M196 132 L188 176" stroke="#4a5058" stroke-width="16" stroke-linecap="round"/>
  <rect x="82" y="158" width="76" height="16" rx="5" fill="#2b2e33" stroke="#14161a" stroke-width="3"/>
  <circle cx="120" cy="188" r="10" fill="#14161a" stroke="#c9a227" stroke-width="4"/>
  <path d="M120 188 L112 224" stroke="#4a5058" stroke-width="19" stroke-linecap="round"/>
  <path d="M96 192 L90 220" stroke="#14161a" stroke-width="7" stroke-linecap="round"/>
  <path d="M93 206 L91 220" stroke="#e8edf2" stroke-width="4" stroke-linecap="round"/>
</svg>
"""
    with open(os.path.join(ASSETS, "logo.svg"), "w", encoding="utf-8") as f:
        f.write(svg)


def desenhar_oficina(img, elevacao=0.0, mostrar_prancheta=True):
    """elevacao 0..1: quanto o engradado subiu (pistões estendidos)."""
    d = ImageDraw.Draw(img)
    W, H = img.size
    sx, sy = W / 1200, H / 750

    def X(v):
        return v * sx

    def Y(v):
        return v * sy

    def linha(pontos, cor, largura):
        d.line([(X(x), Y(y)) for x, y in pontos], fill=cor, width=max(1, int(largura * sx)))

    def circulo(cx, cy, r, **kw):
        d.ellipse([X(cx - r), Y(cy - r), X(cx + r), Y(cy + r)], **kw)

    # parede de pegboard + chão
    d.rectangle([0, 0, W, Y(590)], fill=MADEIRA)
    for gx in range(30, 1200, 46):
        for gy in range(26, 580, 46):
            circulo(gx, gy, 3, fill=(0, 0, 0))
    d.rectangle([0, Y(590), W, H], fill=(51, 49, 46))
    d.rectangle([0, Y(590), W, Y(612)], fill=AMARELO)
    for i in range(-1, 16):
        x = i * 84
        d.polygon([(X(x), Y(612)), (X(x + 42), Y(590)), (X(x + 84), Y(590)), (X(x + 42), Y(612))],
                  fill=(38, 34, 26))
    # ferramentas penduradas
    linha([(70, 90), (70, 190)], GRAFITE_ESCURO, 10)
    circulo(70, 74, 17, outline=LATAO, width=max(2, int(8 * sx)))
    linha([(52, 190), (88, 190)], GRAFITE_ESCURO, 9)
    linha([(640, 80), (618, 160)], GRAFITE_ESCURO, 8)
    linha([(640, 80), (662, 160)], GRAFITE_ESCURO, 8)
    d.rectangle([X(618), Y(160), X(662), Y(176)], fill=LARANJA)
    # cavalete
    linha([(360, 560), (292, 680)], (29, 26, 21), 13)
    linha([(360, 560), (432, 680)], (29, 26, 21), 13)
    linha([(360, 560), (360, 680)], (29, 26, 21), 11)
    d.rounded_rectangle([X(268), Y(676), X(458), Y(692)], radius=6, fill=(29, 26, 21))
    # mochila de bateria
    d.rounded_rectangle([X(238), Y(206), X(292), Y(336)], radius=12, fill=(43, 46, 51),
                        outline=GRAFITE_ESCURO, width=max(2, int(5 * sx)))
    d.rectangle([X(250), Y(224), X(280), Y(296)], fill=AMARELO)
    d.polygon([(X(268), Y(232)), (X(256), Y(262)), (X(266), Y(262)), (X(258), Y(288)),
               (X(278), Y(254)), (X(267), Y(254)), (X(276), Y(232))], fill=(38, 34, 26))
    # manequim: cabeça
    circulo(362, 126, 44, fill=MANEQUIM, outline=(138, 118, 79), width=max(2, int(4 * sx)))
    d.pieslice([X(318), Y(82), X(406), Y(170)], 180, 360, fill=GRAFITE)
    d.rectangle([X(348), Y(164), X(376), Y(190)], fill=(200, 178, 138))
    circulo(378, 128, 5, fill=(38, 34, 26))
    # peitoral
    d.polygon([(X(290), Y(190)), (X(434), Y(190)), (X(448), Y(330)), (X(362), Y(356)),
               (X(276), Y(330))], fill=(74, 80, 88), outline=GRAFITE_ESCURO)
    d.line([(X(288), Y(248)), (X(362), Y(236)), (X(438), Y(248))], fill=LARANJA,
           width=max(2, int(9 * sx)))
    circulo(362, 282, 22, fill=GRAFITE_ESCURO, outline=LATAO, width=max(2, int(5 * sx)))
    circulo(362, 282, 8, fill=(255, 139, 61))
    for cx, cy in [(306, 208), (420, 208), (296, 318), (430, 318)]:
        circulo(cx, cy, 6, fill=LATAO)
    # braço com pistões; cotovelo/mão sobem com a elevação
    ombro = (440, 214)
    cotovelo = (536, 300 - 46 * elevacao)
    mao = (512, 420 - 92 * elevacao)
    linha([ombro, cotovelo], (74, 80, 88), 38)
    linha([(424, 248), (492, 318 - 40 * elevacao)], GRAFITE_ESCURO, 16)
    linha([(466, 288 - 26 * elevacao), (512, 330 - 40 * elevacao)], CROMO, 9)
    circulo(*ombro, 24, fill=GRAFITE_ESCURO, outline=LATAO, width=max(2, int(6 * sx)))
    linha([cotovelo, mao], (74, 80, 88), 33)
    linha([(560, 316 - 46 * elevacao), (542, 404 - 86 * elevacao)], GRAFITE_ESCURO, 14)
    linha([(552, 356 - 62 * elevacao), (546, 400 - 84 * elevacao)], CROMO, 8)
    circulo(*cotovelo, 20, fill=GRAFITE_ESCURO, outline=LATAO, width=max(2, int(6 * sx)))
    circulo(*mao, 16, fill=MANEQUIM, outline=(138, 118, 79), width=max(2, int(4 * sx)))
    # engradado
    topo = 436 - 92 * elevacao
    d.rectangle([X(448), Y(topo), X(598), Y(topo + 110)], fill=(154, 107, 56),
                outline=(94, 63, 28), width=max(2, int(6 * sx)))
    for frac in (0.33, 0.66):
        linha([(448, topo + 110 * frac), (598, topo + 110 * frac)], (94, 63, 28), 5)
    linha([(523, topo), (523, topo + 110)], (94, 63, 28), 5)
    linha([(448, topo), (598, topo + 110)], (94, 63, 28), 4)
    linha([(598, topo), (448, topo + 110)], (94, 63, 28), 4)
    d.rectangle([X(486), Y(topo + 40), X(560), Y(topo + 72)], fill=(217, 200, 168))
    d.text((X(523), Y(topo + 56)), "18 kg", font=fonte(int(24 * sx), True),
           fill=(61, 40, 16), anchor="mm")
    # cinto e pernas com pistões
    d.rounded_rectangle([X(282), Y(344), X(444), Y(382)], radius=10, fill=(43, 46, 51),
                        outline=GRAFITE_ESCURO, width=max(2, int(5 * sx)))
    d.rectangle([X(344), Y(352), X(382), Y(374)], fill=LATAO)
    quadril, joelho, tornozelo = (362, 398), (344, 506), (362, 600)
    linha([quadril, joelho], (74, 80, 88), 40)
    linha([(316, 406), (304, 496)], GRAFITE_ESCURO, 15)
    linha([(310, 452), (306, 492)], CROMO, 8)
    circulo(*quadril, 20, fill=GRAFITE_ESCURO, outline=LATAO, width=max(2, int(6 * sx)))
    linha([joelho, tornozelo], (74, 80, 88), 34)
    linha([(382, 514), (394, 592)], GRAFITE_ESCURO, 14)
    linha([(388, 552), (393, 590)], CROMO, 8)
    circulo(*joelho, 19, fill=GRAFITE_ESCURO, outline=LATAO, width=max(2, int(6 * sx)))
    circulo(*tornozelo, 15, fill=GRAFITE_ESCURO, outline=LATAO, width=max(2, int(5 * sx)))
    d.polygon([(X(344), Y(606)), (X(426), Y(606)), (X(440), Y(628)), (X(332), Y(628))],
              fill=(43, 46, 51), outline=GRAFITE_ESCURO)
    # etiquetas
    for texto, (tx, ty) in [("ombro", (474, 200)), ("cotovelo", (566, 292 - 46 * elevacao)),
                            ("lombar", (196, 362)), ("joelho", (250, 506)),
                            ("tornozelo", (404, 576))]:
        d.text((X(tx), Y(ty)), texto, font=fonte(int(19 * sx)), fill=CREME, anchor="lm")

    if mostrar_prancheta:
        # prancheta de especificações
        d.rounded_rectangle([X(700), Y(84), X(1152), Y(664)], radius=14, fill=(239, 230, 207),
                            outline=(74, 56, 32), width=max(2, int(5 * sx)))
        d.rounded_rectangle([X(838), Y(58), X(1014), Y(108)], radius=10, fill=(160, 166, 173),
                            outline=(51, 55, 61), width=max(2, int(4 * sx)))
        d.text((X(726), Y(130)), "ARA 961 — EXOESQUELETOS", font=fonte(int(24 * sx), True),
               fill=(38, 34, 26))
        d.text((X(726), Y(168)), "ficha de dimensionamento (simulação)",
               font=fonte(int(20 * sx)), fill=(92, 77, 51))
        linhas = [
            ("Levantar 18 kg · assistência 45%", None),
            ("Ombro", "24,16 N·m · 43,9%"),
            ("Cotovelo", "17,52 N·m · 43,8%"),
            ("Lombar", "64,46 N·m · 58,6%"),
            ("Quadril", "58,70 N·m · 58,7%"),
            ("Joelho", "62,51 N·m · 65,8%"),
            ("Tornozelo", "45,52 N·m · 70,0%"),
        ]
        y = 214
        for rotulo, valor in linhas:
            if valor is None:
                d.text((X(726), Y(y)), rotulo, font=fonte(int(21 * sx), True), fill=(179, 74, 8))
            else:
                d.text((X(726), Y(y)), rotulo, font=fonte(int(21 * sx)), fill=(38, 34, 26))
                d.text((X(1126), Y(y)), valor, font=fonte(int(21 * sx)), fill=(38, 34, 26),
                       anchor="ra")
            y += 42
        d.text((X(726), Y(y + 6)), "autonomia 4,76 h · mobilidade 73,6%",
               font=fonte(int(20 * sx)), fill=(38, 34, 26))
        # carimbo do veredito
        d.rounded_rectangle([X(742), Y(556), X(1110), Y(606)], radius=10,
                            outline=(46, 107, 52), width=max(2, int(5 * sx)))
        d.text((X(926), Y(581)), "DENTRO DOS LIMITES FICTÍCIOS",
               font=fonte(int(19 * sx), True), fill=(46, 107, 52), anchor="mm")
    # faixa de aviso
    d.rectangle([0, Y(700), W, H], fill=AMARELO)
    d.text((X(600), Y(725)),
           "SIMULAÇÃO DE BRINQUEDO — não é equipamento real nem recomendação de uso",
           font=fonte(int(23 * sx), True), fill=(38, 34, 26), anchor="mm")
    return img


def print_png():
    img = Image.new("RGB", (1200, 750), MADEIRA)
    desenhar_oficina(img, elevacao=0.55, mostrar_prancheta=True)
    img.save(os.path.join(ASSETS, "print.png"))


def demo_gif():
    quadros = []
    for i in range(24):
        fase = i / 24
        elevacao = 0.5 - 0.5 * math.cos(fase * 2 * math.pi)  # sobe e desce
        img = Image.new("RGB", (820, 513), MADEIRA)
        desenhar_oficina(img, elevacao=elevacao, mostrar_prancheta=True)
        quadros.append(img.convert("P", palette=Image.ADAPTIVE, colors=128))
    quadros[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=110, loop=0)


if __name__ == "__main__":
    os.makedirs(ASSETS, exist_ok=True)
    logo()
    print_png()
    demo_gif()
    print("assets gerados: logo.svg, print.png, demo.gif")
