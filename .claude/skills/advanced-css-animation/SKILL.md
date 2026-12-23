---
name: advanced-css-animation
description: Geavanceerde CSS en animatie: scroll-driven animations, view transitions, subtiele micro-interacties, met fallback en reduced-motion.
---

# Advanced Css Animation

Beweging is functie: oriëntatie, feedback, hiërarchie. Wat niets betekent, wordt weggelaten.

## Workflow
1. Kies eerst CSS (scroll-driven `animation-timeline: view()`, transitions, `@starting-style`), dan pas JS (GSAP/Motion) als CSS tekortschiet.
2. Wikkel in `@supports (animation-timeline:view())` en `@media (prefers-reduced-motion:no-preference)`.
3. Animeer alleen `transform` en `opacity`; nooit layout-eigenschappen.
4. Duur 150–250 ms voor feedback, 600–900 ms voor onthullingen; één easing per project.
5. Geen animatie op LCP-element bij laden.

## Kwaliteitsnormen
- Zonder animatie-ondersteuning is de pagina volledig leesbaar (elementen zijn niet standaard verborgen).
- Geen autoplay-loops, geen parallax die misselijk maakt, geen animatie > 1 s.
- CLS blijft 0.

## Controleprocedure
- [ ] Lighthouse CLS = 0, TBT < 50 ms.
- [ ] Test met `prefers-reduced-motion: reduce` aan: geen beweging.
- [ ] Controleer op een 4x-vertraagde CPU (DevTools throttling) of scrollen soepel blijft.

## Randvoorwaarden
- Kosten: R$ 0,00. Alleen bestaande abonnementen en gratis, open-source tools.
- Wijzig `main` niet, merge en publiceer niets zonder toestemming.
- Behoud bestaande functies (Trinks, WhatsApp, openingstijden, JSON-LD, privacypagina).
