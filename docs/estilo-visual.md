# Estilo visual

Referência: os curtas do repositório claude-animated-shorts (apenas estudo de estilo; personagens e histórias são próprios).

## Características
- Personagens 2D desenhados em canvas, como cartões que sempre encaram a câmera: cabeça enorme, olhos deadpan de pálpebra caída, corpo pequeno, pernas de graveto, acessórios que contam quem é (chapéu cônico, capacete colonial, fedora, cartola).
- Mundo 3D pintado: texturas de pedra, tijolo, madeira, telhado e fachadas; objetos com contorno de tinta pós-processado.
- Luz de dois tons (claro/sombra por cena), neblina, brilho só em fontes emissivas, correção de cor.
- Câmera sempre em movimento, ângulos variados, rolagem leve, desfoque de lente por plano.
- Legenda: uma palavra por vez, branca, contorno fino escuro, a cerca de 68% da altura.
- Faixas de texto animadas (mola) para data, local, número e piada; botão "Seguir" no final.

## Como construir um plano (`video/Video.tsx`)
- Cada plano começa no tempo de uma palavra da narração (`at(i)`), com humor de luz (`DAY`, `INDOOR`, `NOITE`, `TARDE`, `FRIO`), câmera `c(posIni, posFim, olharIni, olharFim, {fov, roll, blur, foco})`, cenário e HUD.
- Pessoas: `Gente` (piscar, respirar, andar, pular, acenar). Animais e objetos: cartões de `motor/arte.ts`.
- Cuidados: texto de faixa longe da legenda; nada cobrindo o rosto; pessoas e cartões vivos, sem ficar parados.
- Conferir com quadros de teste de cada plano antes de entregar.

## Referências
- `docs/referencia-visual/piloto_aprovado.jpg`: quadros-piloto aprovados.
- `docs/referencia-visual/EP01_quadros_de_teste.jpg`: um quadro por plano do EP01.
