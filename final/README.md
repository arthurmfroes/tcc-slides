# Apresentação de defesa

Base web da apresentação do TCC de Arthur Moro Fróes, atualizada em 30/11/2026 a partir do manuscrito final em `tcc/manuscrito/`.

## Abrir

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 5174 --strictPort
```

Confira a disponibilidade da porta antes de iniciar. A apresentação é estática e não executa extrações nem usa o backend.

Setas, espaço e Page Down avançam; Page Up retorna. Home vai à capa, End ao encerramento e F abre tela cheia. Links diretos usam `#/slide/N`.

## Sequência publicada

- 1: capa.
- 2–5: micotoxinas, exposição animal, análise e publicação.
- 6–12: catalogação no LAMIC e simulação do trabalho do pesquisador.
- 13–14: soluções existentes e sistemas relacionados.
- 15: objetivo do trabalho.
- 16–23: leitura, seleção, extração e nova tentativa.
- 24–26: deduplicação e síntese, com avanço manual.
- 27: passagem do pipeline para agentes em sessões coordenadas.

A publicação termina no slide 27. Os slides posteriores permanecem no projeto local.

## Fontes dos resultados

- Comparação: `tcc/manuscrito/capitulos/protocolos-avaliacao.tex`.
- Cinco casos: `selecao-qualitativa.tex` e `casos-qualitativos.tex` no mesmo diretório.
- Gráficos do questionário: `tcc/avaliacao/questionario/resultados-2026-11-19/contagens.json` e `resultados-uso-pendentes.tex`.
- Arquitetura: figura aprovada em `tcc/figuras/arquitetura/`.
- Encerramento: `conclusoes.tex`.

A correspondência com a planilha não é apresentada como acurácia. Os gráficos do questionário contam participantes, não registros.

## Verificação

`npm run build` executa a checagem de tipos e gera `dist/`. `npm test` verifica navegação, registro das telas, valores quantitativos e acessibilidade básica.
