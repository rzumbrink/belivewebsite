#!/usr/bin/env python3
"""Belivê Customer Intelligence: klantgedrag -> risico-signalen -> WhatsApp-acties.

Gebruik:  python3 crm/intel.py [export.csv]      (zonder argument: demodata)
Invoer :  CSV met kolommen cliente, telefone, data, servico, profissional, valor [, optin]
Uitvoer:  crm/out/clientes.csv, crm/out/acoes.csv, crm/out/dashboard.html
Alleen standaardbibliotheek, geen installatie nodig.
"""
import csv, sys, html, statistics, datetime as dt, pathlib, urllib.parse
from collections import Counter, defaultdict

BASE = pathlib.Path(__file__).parent
OUT = BASE / "out"
HOJE = dt.date.today()

# ---------- INSTELLINGEN (aanpassen naar wens) ----------
SALAO = "Espaço Belivê"
OFERTA = ""  # bv. "10% de desconto na volta" - leeg = geen aanbieding in bericht
CICLO_PADRAO = {"mech": 90, "color": 60, "corte": 45, "escova": 30, "hidrat": 30, "mani": 21, "pedi": 21}
CICLO_DEFAULT = 45
VIP_TOP = 0.10          # top 10% op omzet = VIP
NOVA_DIAS = 45          # 1 bezoek en binnen X dagen = nieuw
ALIAS = {"cliente": ["cliente", "nome", "klant"], "telefone": ["telefone", "celular", "whatsapp", "fone"],
         "data": ["data", "date", "datum"], "servico": ["servico", "serviço", "service"],
         "profissional": ["profissional", "professional"], "valor": ["valor", "total", "value"],
         "optin": ["optin", "aceita_mensagens", "autoriza"]}

def col(row, key):
    for a in ALIAS[key]:
        for k in row:
            if k and k.strip().lower() == a:
                return (row[k] or "").strip()
    return ""

def parse_data(s):
    for f in ("%Y-%m-%d", "%d/%m/%Y", "%d/%m/%y"):
        try: return dt.datetime.strptime(s, f).date()
        except ValueError: pass
    return None

def parse_valor(s):
    s = s.replace("R$", "").strip()
    if "," in s: s = s.replace(".", "").replace(",", ".")
    try: return float(s)
    except ValueError: return 0.0

def ciclo_servico(servico):
    s = servico.lower()
    return next((v for k, v in CICLO_PADRAO.items() if k in s), CICLO_DEFAULT)

def carregar(path):
    clientes = defaultdict(list)
    with open(path, newline="", encoding="utf-8-sig") as f:
        head = f.readline(); f.seek(0)
        for r in csv.DictReader(f, delimiter=";" if head.count(";") > head.count(",") else ","):
            d = parse_data(col(r, "data"))
            if not d: continue
            tel = "".join(c for c in col(r, "telefone") if c.isdigit())
            nome = col(r, "cliente")
            chave = tel or nome.lower()
            if not chave: continue
            clientes[chave].append(dict(nome=nome, tel=tel, data=d, servico=col(r, "servico"),
                                        prof=col(r, "profissional"), valor=parse_valor(col(r, "valor")),
                                        optin=col(r, "optin").lower()))
    return clientes

def analisar(clientes):
    res = []
    for chave, ev in clientes.items():
        ev.sort(key=lambda e: e["data"])
        dias = sorted({e["data"] for e in ev})
        intervalos = [(b - a).days for a, b in zip(dias, dias[1:])]
        serv = Counter(e["servico"] for e in ev if e["servico"]).most_common(1)
        prof = Counter(e["prof"] for e in ev if e["prof"]).most_common(1)
        serv = serv[0][0] if serv else ""
        prof = prof[0][0] if prof else ""
        if len(intervalos) >= 2: esperado = statistics.median(intervalos)
        elif intervalos: esperado = intervalos[0]
        else: esperado = ciclo_servico(serv)
        esperado = max(14, esperado)
        desde = (HOJE - dias[-1]).days
        razao = desde / esperado
        total = sum(e["valor"] for e in ev)
        ticket = total / len(ev)
        anual = ticket * min(12, 365 / esperado)
        if len(dias) == 1 and desde <= NOVA_DIAS: seg = "Nova"
        elif razao < 1.0: seg = "Ativa"
        elif razao < 1.5: seg = "Atenção"
        elif razao < 2.5 and desde < 240: seg = "Em risco"
        else: seg = "Perdida"
        optin = ev[-1]["optin"]
        res.append(dict(cliente=ev[-1]["nome"], telefone=ev[-1]["tel"], visitas=len(dias), ultima=dias[-1].isoformat(),
                        dias_sem_vir=desde, ciclo_dias=round(esperado), atraso=round(razao, 2),
                        risco=min(100, round(max(0, razao - .7) * 55)), segmento=seg, vip=False,
                        gasto_total=round(total, 2), ticket=round(ticket, 2), valor_anual=round(anual),
                        servico=serv, profissional=prof, aceita=(optin not in ("nao", "não", "n", "0", "false"))))
    if res:
        corte = sorted((r["gasto_total"] for r in res), reverse=True)[max(0, int(len(res) * VIP_TOP) - 1)]
        for r in res: r["vip"] = r["gasto_total"] >= corte and r["visitas"] >= 3
    return sorted(res, key=lambda r: (-r["risco"], -r["valor_anual"]))

def mensagem(r):
    n = r["cliente"].split()[0].title() if r["cliente"] else ""
    s = r["servico"].lower() or "horário"
    p = f" com a {r['profissional']}" if r["profissional"] else ""
    of = f" {OFERTA}." if OFERTA else ""
    if r["segmento"] == "Nova":
        return f"Oi {n}! Foi um prazer te receber no {SALAO} 💛 Gostou do resultado? Quando quiser marcar o próximo {s}{p}, é só me chamar!"
    if r["vip"] and r["segmento"] in ("Ativa", "Atenção"):
        return f"Oi {n}! Obrigada por ser tão especial para o {SALAO} 💛 Separei um horário prioritário para você{p}. Quer que eu reserve?"
    if r["segmento"] == "Atenção":
        return f"Oi {n}! Já está chegando a hora do seu {s} 😉 Tenho horários esta semana{p}. Quer que eu reserve um para você?"
    if r["segmento"] == "Em risco":
        return f"Oi {n}, sentimos sua falta no {SALAO}! 💛 Faz um tempinho desde o seu último {s}.{of} Posso ver um horário{p} para você?"
    if r["segmento"] == "Perdida":
        return f"Oi {n}! Faz tempo que não nos vemos e queremos te rever no {SALAO} 💛{of} Temos novidades! Posso te ajudar a marcar um horário?"
    return ""

def wa_link(tel, texto):
    if not tel: return ""
    tel = tel if tel.startswith("55") else "55" + tel
    return f"https://wa.me/{tel}?text={urllib.parse.quote(texto)}"

def gravar(res):
    OUT.mkdir(exist_ok=True)
    campos = list(res[0].keys())
    with (OUT / "clientes.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, campos); w.writeheader(); w.writerows(res)
    acoes = []
    for r in res:
        if r["segmento"] in ("Ativa",) and not r["vip"]: continue
        if not r["aceita"]: continue
        m = mensagem(r)
        if m: acoes.append(dict(prioridade=r["risco"], cliente=r["cliente"], segmento=r["segmento"], vip="sim" if r["vip"] else "",
                                telefone=r["telefone"] or "ONTBREEKT", dias_sem_vir=r["dias_sem_vir"], valor_anual=r["valor_anual"], mensagem=m,
                                link_whatsapp=wa_link(r["telefone"], m)))
    with (OUT / "acoes.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, list(acoes[0].keys())) if acoes else None
        if w: w.writeheader(); w.writerows(acoes)
    return acoes

def dashboard(res, acoes):
    e = html.escape
    cont = Counter(r["segmento"] for r in res)
    ordem = [("Nova", "#6aa6a0"), ("Ativa", "#4f9d69"), ("Atenção", "#e0b13c"), ("Em risco", "#d9822b"), ("Perdida", "#b5413a")]
    total = len(res) or 1
    risco_valor = sum(r["valor_anual"] for r in res if r["segmento"] in ("Atenção", "Em risco"))
    perd_valor = sum(r["valor_anual"] for r in res if r["segmento"] == "Perdida")
    retorno = sum(1 for r in res if r["visitas"] > 1) / total * 100
    barra = "".join(f'<div style="flex:{cont[s]};background:{c}" title="{s}: {cont[s]}">{cont[s] or ""}</div>' for s, c in ordem if cont[s])
    leg = "".join(f'<span><i style="background:{c}"></i>{s} <b>{cont[s]}</b></span>' for s, c in ordem)
    linhas = "".join(
        f'<tr><td>{e(a["cliente"])}{" ⭐" if a["vip"] else ""}</td><td>{e(a["segmento"])}</td><td>{a["dias_sem_vir"]}</td>'
        f'<td>R$ {a["valor_anual"]:,}</td><td class="m">{e(a["mensagem"])}</td>'
        f'<td><a href="{e(a["link_whatsapp"])}" target="_blank" rel="noopener">WhatsApp</a></td></tr>'
        for a in sorted(acoes, key=lambda a: -a["prioridade"])[:60])
    top = "".join(f'<tr><td>{e(r["cliente"])}</td><td>{r["visitas"]}</td><td>R$ {r["gasto_total"]:,.0f}</td><td>{e(r["servico"])}</td><td>{e(r["profissional"])}</td></tr>'
                  for r in sorted((r for r in res if r["vip"]), key=lambda r: -r["gasto_total"])[:10])
    return f"""<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Belivê – Customer Intelligence</title><meta name="robots" content="noindex">
<style>body{{font:15px/1.5 system-ui,sans-serif;margin:0;background:#faf7f4;color:#2b2623}}main{{max-width:1100px;margin:auto;padding:24px}}
h1{{font-weight:600}}.k{{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin:16px 0}}
.k div{{background:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 1px 3px #0001}}.k b{{display:block;font-size:26px}}
.bar{{display:flex;height:34px;border-radius:8px;overflow:hidden;color:#fff;font-weight:600;text-align:center;line-height:34px}}
.leg{{display:flex;flex-wrap:wrap;gap:16px;margin:8px 0 24px}}.leg i{{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px}}
table{{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;font-size:14px}}
th,td{{padding:8px 10px;text-align:left;border-bottom:1px solid #eee;vertical-align:top}}th{{background:#f1ebe5}}.m{{max-width:420px;color:#555}}
a{{color:#fff;background:#25a244;padding:4px 10px;border-radius:14px;text-decoration:none;white-space:nowrap}}
.t{{overflow-x:auto}}small{{color:#777}}</style><main>
<h1>Customer Intelligence – {e(SALAO)}</h1><small>Stand {HOJE.strftime('%d/%m/%Y')} · {len(res)} klanten · vertrouwelijk (LGPD)</small>
<div class="k"><div><b>{len(res)}</b>klanten</div><div><b>{retorno:.0f}%</b>kwam terug (≥2 bezoeken)</div>
<div><b>R$ {risco_valor:,}</b>jaaromzet nu nog te redden</div><div><b>R$ {perd_valor:,}</b>jaaromzet al verloren</div></div>
<div class="bar">{barra}</div><div class="leg">{leg}</div>
<h2>Vandaag benaderen (top 60 op risico)</h2><div class="t"><table><tr><th>Klant</th><th>Segment</th><th>Dagen weg</th><th>Waarde/jaar</th><th>Voorgesteld bericht</th><th></th></tr>{linhas}</table></div>
<h2>VIP-klanten (top {int(VIP_TOP*100)}%)</h2><div class="t"><table><tr><th>Klant</th><th>Bezoeken</th><th>Besteed</th><th>Vaste dienst</th><th>Vaste profissional</th></tr>{top}</table></div>
</main></html>"""

def main():
    arq = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else BASE / "demo" / "atendimentos.csv"
    if not arq.exists():
        sys.exit(f"Bestand niet gevonden: {arq}  (voor demodata eerst: python3 crm/demo_data.py)")
    res = analisar(carregar(arq))
    if not res: sys.exit("Geen bruikbare rijen gevonden. Controleer kolomnamen/datumformaat.")
    acoes = gravar(res)
    (OUT / "dashboard.html").write_text(dashboard(res, acoes), encoding="utf-8")
    c = Counter(r["segmento"] for r in res)
    print(f"{len(res)} klanten | " + " | ".join(f"{k}: {v}" for k, v in c.items()))
    print(f"{len(acoes)} WhatsApp-acties klaar -> {OUT}/acoes.csv  |  dashboard -> {OUT}/dashboard.html")

if __name__ == "__main__":
    main()
