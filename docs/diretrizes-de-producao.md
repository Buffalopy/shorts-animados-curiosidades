# Diretrizes de produção

Definidas pelo autor em 01/12/2026.

## Formato
- Vertical 9:16, 1080x1920 na composição, renderizado a 1440x2560 (`--scale=1.3333333333333333`; o valor curto, 1.3333, gera altura não inteira e quebra o render).
- 30 fps, 55 a 70 s, português do Brasil, legenda de uma palavra por vez.
- Texto de cada episódio: gancho absurdo sem contexto, situação, problema, tentativa, solução ou desfecho.

## CTA (aprovada)
- Simples, rápida, sem prometer nada.
- Uma pergunta ligada ao tema, embutida na piada final da narração. Nada de pedido no meio da história.
- Na tela, botão "Seguir" animado durante a pergunta; o pedido de seguir não é narrado.
- Nas descrições: a pergunta, "Comenta aí" e "Siga a série".
- Reprovada: "Como seria o seu boneco nessa história?" no meio do texto.

## Regras de trabalho
- Nunca renderizar o vídeo final na sessão de IA: só quadros de teste. A renderização é na máquina do autor.
- Um episódio por vez: texto, narração gravada, sincronia, cenas, quadros de teste, entrega.
- Cada pasta de episódio nasce com roteiro.md, narracao.txt, descricoes.txt, audio/ e renderizar.bat.
- Fontes e cuidados factuais ficam no roteiro (números, "pode ter", fêmea/macho, etc.).

## Sincronia da legenda
Sem modelo de transcrição disponível, `ferramentas/sincronizar_palavras.py` usa as pausas do áudio, a duração estimada por espeak-ng e programação dinâmica. A precisão é de décimos de segundo; se uma palavra entrar fora de hora, corrija em `video/words.json`.

## Estado
- Narração gravada: EP01 e EP02. EP03 a EP05 ainda sem narração.
- Sem música nem efeitos sonoros.
