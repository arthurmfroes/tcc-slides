# Apresentação de defesa

Base web da apresentação do TCC de Arthur Moro Fróes, atualizada em 30/11/2026 a partir do manuscrito final em `tcc/manuscrito/`.

## Abrir

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 5174 --strictPort
```

Confira a disponibilidade da porta antes de iniciar. A apresentação é estática e não executa extrações nem usa o backend.

Setas, espaço e Page Down avançam; Page Up retorna. Home vai à capa, End ao encerramento e F abre tela cheia. Links diretos usam `#/slide/N`.

## Sequência

- 1: capa.
- 2–5: abertura ilustrada, com revelação manual de ração, exposição animal, análise e publicação.
- 6–13: LAMIC e exemplos de leitura do artigo.
- 14–17: soluções existentes, metodologia, evolução e arquitetura.
- 18–23: preparação do documento, tabelas e papéis dos agentes.
- 24–31: percurso animado de uma ocorrência, com evidências e operações.
- 32: interface.
- 33–38: avaliação quantitativa e investigação qualitativa.
- 39–41: teste com pesquisadores, percepções e limites.
- 42–44: contribuição, trabalhos futuros e encerramento.

Os avanços de câmera contam como telas. Os slides são apoio visual à fala, sem transcrever a redação do TCC.

## Fontes dos resultados

- Comparação: `tcc/manuscrito/capitulos/protocolos-avaliacao.tex`.
- Cinco casos: `selecao-qualitativa.tex` e `casos-qualitativos.tex` no mesmo diretório.
- Gráficos do questionário: `tcc/avaliacao/questionario/resultados-2026-11-19/contagens.json` e `resultados-uso-pendentes.tex`.
- Arquitetura: figura aprovada em `tcc/figuras/arquitetura/`.
- Encerramento: `conclusoes.tex`.

A correspondência com a planilha não é apresentada como acurácia. Os gráficos do questionário contam participantes, não registros.

## Verificação

`npm run build` executa a checagem de tipos e gera `dist/`. `npm test` verifica navegação, registro das telas, valores quantitativos e acessibilidade básica.
