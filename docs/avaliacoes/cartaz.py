#!/usr/bin/env python3
"""Gera cartaz-avaliacao.pdf (A5) com QR.  Uso: python3 docs/avaliacoes/cartaz.py [LINK]
Sem LINK usa o mesmo link de avaliação do site (placeId em conteudo.js).
Precisa de: pip install segno playwright"""
import re, sys, pathlib, segno
from playwright.sync_api import sync_playwright

aqui = pathlib.Path(__file__).resolve().parent
raiz = aqui.parent.parent
pid = re.search(r"placeId:\s*'([^']+)'", (raiz / 'conteudo.js').read_text(encoding='utf-8')).group(1)
link = sys.argv[1] if len(sys.argv) > 1 else f'https://search.google.com/local/writereview?placeid={pid}'
qr = segno.make(link, error='q').svg_inline(scale=1, border=4, omitsize=True, dark='#28221f')
fonte = (raiz / 'fonts').as_uri()
html = f'''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>
@font-face{{font-family:t;src:url({fonte}/cormorant-garamond-latin-500-normal.woff2)}}
@font-face{{font-family:s;src:url({fonte}/montserrat-latin-wght-normal.woff2)}}
@page{{size:A5;margin:0}}body{{margin:0;width:148mm;height:209mm;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f6f1e9;color:#28221f;font:13pt/1.45 s,sans-serif;text-align:center}}
.b{{font:34pt t,serif;letter-spacing:.14em}}h1{{font:500 30pt/1.1 t,serif;margin:8mm 12mm 3mm}}p{{margin:0 14mm}}
svg{{width:78mm;height:78mm;background:#fff;margin:7mm 0}}small{{font-size:10pt;margin-top:8mm}}</style>
<div class="b">BELIVÊ</div><h1>Gostou do atendimento?</h1><p>Conte para a gente no Google.</p>{qr}
<p>Aponte a câmera do celular para o QR code<br>e escreva sua opinião sincera.</p><small>Espaço Belivê · Itambé, Caucaia · @eb_espacobelive</small></html>'''
tmp = aqui / '_cartaz.html'
tmp.write_text(html, encoding='utf-8')
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 559, 'height': 790})
    pg.goto(tmp.as_uri()); pg.evaluate('document.fonts.ready')
    pg.pdf(path=str(aqui / 'cartaz-avaliacao.pdf'), prefer_css_page_size=True, print_background=True)
    pg.screenshot(path=str(aqui / 'cartaz-avaliacao.png'))
    b.close()
tmp.unlink()
print(link)
