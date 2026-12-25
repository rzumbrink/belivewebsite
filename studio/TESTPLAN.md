# Testprocedure en gate
## Pakket en installatietest (geen netwerk)
Vanuit pakket: python3 scripts/validate.py; python3 -m unittest discover -s tests -v.
## Project (alleen na lokaal akkoord)
1. Leg branch/ref, OS, browser, buildscript en fixture vast. Lees package.json scripts op netwerk/side effects vóór uitvoering. Bestaande deps alleen; geen npm install/npx downloads.
2. Baseline en after: homepage, belangrijkste CTA, nav, contact, service/detail, error/empty, login indien private, dashboard. Gebruik localhost gebonden server en blokkeer externe netwerkrequests. Geen productie endpoints; mock forms, analytics, boekingen, betalingen; vul uitsluitend fictieve gegevens in.
3. Desktop 1440x900, tablet 768x1024, mobile 390x844 en 360x800. Screenshots bij fixed viewport; inspecteer gehele scroll. Test 200% zoom en toetsenbord: Tab/Shift-Tab, Escape, Enter, focus restore.
4. Functionaliteit: nav links/diepe route, foutmeldingen, empty/loading, back, reload, language switch, validatie, simulatie van succes/fout. Finance: totalen in cents, valuta apart, status open/paid/overdue/partial, persist na reload, duplicaatdetectie, export/import, unauthorized access. Fala: juiste/onjuiste antwoord, audio fallback, snelheid, progress, kindermodule zonder data.
5. Security: niet-ingelogde/andere rol mag private route/data niet inzien; controleer browser network, storage, logs, build, query strings, no secrets. Geen echte persoonlijke data.
6. Performance: 3 identieke lokale Lighthouse tests indien Chrome/Lighthouse beschikbaar, medianen; noteer lab/field onderscheid. WCAG manual + tool indien beschikbaar. SEO: publiek alleen, check html/meta/sitemap/local facts; private auth + noindex.
7. Kritische reviewer herhaalt kernflows onafhankelijk met dezelfde fixture; archiveer alleen veilige screenshots en consolelogs, geen credentials. Markeer PASS/FAIL/NOT RUN; BLOCK voor kosten, privacy, broken main flow, regressie, open critical. Niet-getest is niet PASS. Geen deploy.
## Voorbeeld testmatrix
| ID | Actie | Verwacht | bewijs |
|---|---|---|---|
| T01 | open homepage 390px | CTA zichtbaar, geen overflow | screenshot |
| T02 | toetsenbord nav/modal | focus zichtbaar en hersteld | manual |
| T03 | submit mock form leeg | begrijpelijke fout, geen netwerk | testlog |
| T04 | ongeautoriseerde private URL | weigering, geen JSON-lek | local test |
| T05 | 3 Lighthouse runs | medianen en omstandigheden | report |
| T06 | reduced motion | rustige alternatieven | screenshot |
| T07 | finance fixture | 15000 BRL cents open, 10000 betaald; EUR separaat | formula |
| T08 | production/no network | geen externe connecties | network log |
