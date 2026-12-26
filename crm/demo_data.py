#!/usr/bin/env python3
"""Maakt FICTIEVE demodata (geen echte klanten) in crm/demo/atendimentos.csv"""
import csv, random, datetime as dt, pathlib
random.seed(7)
HOJE = dt.date.today()
NOMES = "Ana Beatriz Carla Daniela Eduarda Fernanda Gabriela Helena Isabela Juliana Karen Larissa Mariana Natalia Paula Rafaela Sabrina Tatiana Vanessa Yasmin".split()
SOBRE = "Silva Souza Lima Costa Oliveira Pereira Alves Rocha Moura Barros".split()
SERV = {"Corte feminino": (45, 80), "Escova": (30, 60), "Coloração": (60, 220), "Mechas": (90, 480),
        "Manicure": (21, 40), "Hidratação": (30, 90)}
PROF = ["Regi", "Naty", "Camila", "Jana"]
rows = []
for i in range(140):
    nome = f"{random.choice(NOMES)} {random.choice(SOBRE)}"
    tel = f"8590000{i:04d}"
    serv = random.choice(list(SERV)); ciclo, preco = SERV[serv]
    prof = random.choice(PROF)
    perfil = random.choices(["fiel", "irregular", "parou", "nova"], [4, 3, 3, 2])[0]
    if perfil == "nova":
        start = HOJE - dt.timedelta(days=random.randint(5, 40)); n = 1
    else:
        start = HOJE - dt.timedelta(days=random.randint(300, 700)); n = 99
    d = start
    optin = "sim" if random.random() > 0.1 else "nao"
    stop = d + dt.timedelta(days=random.randint(90, 400)) if perfil == "parou" else None
    while d <= HOJE and n > 0:
        if stop and d > stop: break
        rows.append([nome, tel, d.isoformat(), serv if random.random() > .2 else random.choice(list(SERV)), prof,
                     round(preco * random.uniform(.85, 1.3), 2), optin])
        step = ciclo * (random.uniform(.8, 1.2) if perfil != "irregular" else random.uniform(.6, 2.2))
        d += dt.timedelta(days=max(7, int(step))); n -= 1
out = pathlib.Path(__file__).parent / "demo" / "atendimentos.csv"
with out.open("w", newline="", encoding="utf-8") as f:
    w = csv.writer(f); w.writerow(["cliente", "telefone", "data", "servico", "profissional", "valor", "optin"]); w.writerows(rows)
print(f"{len(rows)} fictieve afspraken -> {out}")
