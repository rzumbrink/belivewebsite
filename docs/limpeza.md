# Limpeza de código e arquivos (26-12-2026)

Método: build do tema atual com a loja ligada e build dos temas `base` e `b`; depois, busca de cada classe CSS e cada arquivo de `img/` e `fonts/` no HTML e JS gerados e no código.

## Removido (nada usa)

| Item | Prova |
|---|---|
| `img/mapa-560.webp` + entrada no manifest | só aparecia na chave `mapaImg` do build; nenhum modelo tem `{{mapaImg}}` |
| chave `mapaImg` em `scripts/build.js` | idem |
| regras CSS `.map img` | o bloco do mapa não tem `<img>` |
| classe CSS `.arco` | em nenhum HTML, JS ou modelo, em nenhum dos três temas |
| ramo de produtos no filtro genérico (`src/app.js`) | o bloco retorna antes quando `data-filtro="produtos"` |

## Mantido no repositório, mas não publicado

O build agora copia para `dist/` só o que alguma página usa.

| Item | Situação |
|---|---|
| `img/prod-*.webp` (fotos de produtos) | voltam sozinhas se `lojaConfig.ativa: true` |
| `img/vaga-cabeleireiro-itambe-*.webp` | nenhuma página usa; é um cartaz seu. Apagar só com seu OK |

## Não mexido (precisa do seu OK)

- Seção Produtos: dados em `conteudo.js`, HTML, CSS e JS. Hoje está desligada (`ativa: false`) e não aparece no site publicado.
- Temas `base` e `b` (só pré-visualização, `THEME=base` / `THEME=b`).

## Não é código morto

Ícones SVG dos serviços, `.arch-b` e `hero.foto2`: reserva usada quando um serviço não tem foto ou o topo não tem vídeo.
