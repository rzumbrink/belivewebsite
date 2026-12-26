# Customer Intelligence (Belivê)

Analyseert klantgedrag, signaleert wie niet terugkomt en maakt WhatsApp-acties.

## Gebruik
```bash
python3 crm/demo_data.py                 # fictieve demodata
python3 crm/intel.py                     # demo
python3 crm/intel.py crm/data/trinks.csv # echte export
```
Uitvoer in `crm/out/`: `dashboard.html`, `acoes.csv` (bericht + wa.me-link), `clientes.csv`.

## Invoer (CSV, `,` of `;`)
`cliente, telefone, data, servico, profissional, valor, optin` (optin: sim/nao, optioneel).
Datum `2026-12-01` of `01/12/2026`. Alternatieve kolomnamen staan in `ALIAS`.

## Logica
- Eigen ritme per klant = mediaan tijd tussen bezoeken (1 bezoek: standaard per dienst).
- Atraso = dagen sinds laatste bezoek ÷ ritme → **Ativa** <1 · **Atenção** 1–1,5 · **Em risco** 1,5–2,5 · **Perdida** >2,5 · **Nova**.
- VIP = top 10% omzet (min. 3 bezoeken). Risicoscore 0–100 en jaarwaarde per klant.
- Berichten per segment in `mensagem()`; aanbieding via `OFERTA`.

## Privacy (LGPD)
- Echte data nooit committen (`crm/out/` en `crm/data/` staan in `.gitignore`).
- Klanten met `optin=nao` krijgen geen actie. Berichten worden niet automatisch verstuurd: jij klikt de link.
