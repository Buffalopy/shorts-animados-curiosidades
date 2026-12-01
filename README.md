# Shorts animados: curiosidades

Histórias reais e curiosas, contadas em vídeos verticais de 55 a 70 s (9:16, 30 fps), em português do Brasil, com legenda palavra a palavra.
Cada episódio começa por um gancho absurdo que só faz sentido depois, explica a situação e mostra como a história se resolveu.
O visual (personagens 2D em um mundo 3D pintado, contorno de tinta, desfoque de lente) é feito em código com Remotion + three.js.

## Episódios

| EP | História | Estado |
|----|----------|--------|
| 01 | A Rinoceronte Vereadora (Cacareco, São Paulo, 1959) | cenas prontas, falta renderizar |
| 02 | A Guerra dos Rabos (ratos de Hanói, 1902) | cenas prontas, falta renderizar |
| 03 | Gatos de Paraquedas (Bornéu, 1960) | cenas prontas, falta renderizar |
| 04 | O Pássaro e o Trem-Bala (Japão, série 500) | cenas prontas, falta renderizar |
| 05 | A Guerra contra os Emus (Austrália, 1932) | roteiro pronto |

Detalhes, fontes e cuidados de cada história em [`docs/historias.md`](docs/historias.md).

## Estrutura

```
EPxx - Nome do Episodio/
  roteiro.md  narracao.txt  descricoes.txt   textos do episódio (TikTok, Instagram, YouTube)
  EPxx.mpeg                                  narração gravada (quando existe)
  audio/                                     alternativa para colocar a narração
  video/                                     index.tsx, Video.tsx (planos), words.json (tempo de cada palavra)
  renderizar.bat                             renderiza em 1440x2560 e junta o áudio (saida/final.mp4)
motor/                                       tudo que os episódios compartilham
  base/                                      código MIT do repositório de referência (ver LICENSE)
  stage.tsx  arte.ts  cenarios.tsx  hud.tsx  palco, desenhos próprios, cenários, legenda e faixas
ferramentas/                                 sincronização das palavras, quadros de teste, painel de quadros
docs/                                        diretrizes, índice de histórias, estilo visual, quadros de referência
```

A raiz do repositório espelha a pasta de trabalho no Windows (`Desktop\NOX\Historias Animadas`), então os caminhos relativos funcionam nos dois lugares.

## Como renderizar (Windows)

1. Instale o Node.js LTS e o ffmpeg (`winget install Gyan.FFmpeg`).
2. Dê dois cliques em `instalar.bat` (uma vez, e de novo quando o `package.json` mudar).
3. Em cada episódio, dê dois cliques em `renderizar.bat`. O vídeo sai em `saida/final.mp4`.

Regra de trabalho: nunca renderizar o vídeo final fora da máquina do autor; no desenvolvimento usam-se apenas quadros de teste (`ferramentas/quadros_de_teste.mjs`).

## Créditos e licenças

- `motor/base/` vem do repositório [claude-animated-shorts](https://github.com/Buffalopy/claude-animated-shorts) (MIT, Copyright (c) 2026 Mr omi). O aviso fica em `motor/base/LICENSE`; `toon.ts` recebeu chapéus novos e acessórios.
- Histórias, personagens, textos e voz são próprios. Os quadros de referência do repositório de origem pertencem a terceiros e servem só para estudo de estilo.
- Remotion tem licença própria (gratuita para indivíduos e pequenas empresas). Fonte das legendas: Libre Franklin (SIL OFL).
