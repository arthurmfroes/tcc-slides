import { ResearchStart, ResearchResult, ResearchSamples, ResearchMethod, ResearchCalculate, ResearchComplete } from "./slides/ResearcherDesktop";
import { OpeningFeed, OpeningAnimal, OpeningAnalysis, OpeningPublication } from "./slides/OpeningContext";
import type { SlideDefinition } from "./types";
import { Slide01Cover } from "./slides/Slide01Cover";
import { Slide02Problem } from "./slides/Slide02Problem";
import { Slide07Objective } from "./slides/Slide07Objective";
import { Slide19TraceOverview, Slide20TraceCell, Slide21TraceReader, Slide22TraceTool, Slide23TraceNormalizer, Slide24TraceAuditor, Slide25TraceRecord, Slide26TraceSummary } from "./slides/Slide09Traceability";
import { Slide10ArchitectureEvolution } from "./slides/Slide10ArchitectureEvolution";
import { Slide11Pipeline } from "./slides/Slide11Pipeline";
import { Slide14ArticlePreparation } from "./slides/Slide14ArticlePreparation";
import { Slide15TableOriginal } from "./slides/Slide15TableOriginal";
import { Slide16TableCrop } from "./slides/Slide16TableCrop";
import { Slide16TableDocling } from "./slides/Slide16TableDocling";
import { Slide17TableVision } from "./slides/Slide17TableVision";
import { Slide14NormalizationAudit } from "./slides/Slide14NormalizationAudit";
import { Slide16Interface } from "./slides/Slide16Interface";
import { Slide17Evaluation } from "./slides/Slide17Evaluation";
import { Slide18Coverage } from "./slides/Slide18Coverage";
import { Slide19FieldCorrespondence } from "./slides/Slide19FieldCorrespondence";
import { Slide20Interpretation } from "./slides/Slide20Interpretation";
import { Slide21NextSteps } from "./slides/Slide21NextSteps";
import { Slide22Closing } from "./slides/Slide22Closing";

import { DefenseRelated, DefenseMethod, DefenseRegional, DefenseErrors, DefenseUsers, DefensePerceptions, DefenseLimits, DefenseFuture } from "./slides/DefenseSlides";

export const slides: SlideDefinition[] = [
  { number: 1, title: "Sistema rastreável baseado em modelos de linguagem para extração de dados de ocorrência de micotoxinas em artigos científicos", component: Slide01Cover },
  { number: 2, title: "Micotoxinas na ração", component: OpeningFeed },
  { number: 3, title: "Exposição animal", component: OpeningAnimal },
  { number: 4, title: "Análise das amostras", component: OpeningAnalysis },
  { number: 5, title: "Resultados publicados", component: OpeningPublication },
  { number: 6, title: "A catalogação no LAMIC", component: Slide02Problem },
  { number: 7, title: "O computador do pesquisador", component: ResearchStart },
  { number: 8, title: "Amostras de trigo na China", component: ResearchSamples },
  { number: 9, title: "Localizando o método analítico", component: ResearchMethod },
  { number: 10, title: "Seis positivas em Shanxi", component: ResearchResult },
  { number: 11, title: "Calculando a positividade", component: ResearchCalculate },
  { number: 12, title: "A linha preenchida", component: ResearchComplete },
  { number: 13, title: "Soluções existentes", component: DefenseRelated },
  { number: 14, title: "Extração com rastreabilidade", component: Slide07Objective },
  { number: 15, title: "Condução do trabalho", component: DefenseMethod },
  { number: 16, title: "Evolução da execução", component: Slide10ArchitectureEvolution },
  { number: 17, title: "Arquitetura do sistema", component: Slide11Pipeline },
  { number: 18, title: "Antes da leitura, o PDF vira uma lista de itens com ID", component: Slide14ArticlePreparation },
  { number: 19, title: "Tabelas exigem um tratamento diferente do texto", component: Slide15TableOriginal },
  { number: 20, title: "A Tabela 6 na orientação de leitura", component: Slide16TableCrop },
  { number: 21, title: "A mesma tabela convertida pelo Docling", component: Slide16TableDocling },
  { number: 22, title: "A mesma tabela reconstruída por modelo de visão", component: Slide17TableVision },
  { number: 23, title: "O normalizador padroniza os termos; o auditor decide cada linha", component: Slide14NormalizationAudit },
  { number: 24, title: "O caminho completo de uma ocorrência", component: Slide19TraceOverview },
  { number: 25, title: "O caminho completo de uma ocorrência", component: Slide20TraceCell },
  { number: 26, title: "O caminho completo de uma ocorrência", component: Slide21TraceReader },
  { number: 27, title: "O caminho completo de uma ocorrência", component: Slide22TraceTool },
  { number: 28, title: "O caminho completo de uma ocorrência", component: Slide23TraceNormalizer },
  { number: 29, title: "O caminho completo de uma ocorrência", component: Slide24TraceAuditor },
  { number: 30, title: "O caminho completo de uma ocorrência", component: Slide25TraceRecord },
  { number: 31, title: "O caminho completo de uma ocorrência", component: Slide26TraceSummary },
  { number: 32, title: "A interface apoia acompanhamento e conferência", component: Slide16Interface },
  { number: 33, title: "Três frentes de avaliação", component: Slide17Evaluation },
  { number: 34, title: "Correspondência com a catalogação", component: Slide18Coverage },
  { number: 35, title: "Correspondência por campo", component: Slide19FieldCorrespondence },
  { number: 36, title: "Por que havia registros sem par?", component: Slide20Interpretation },
  { number: 37, title: "O resultado conjunto esconde diferenças regionais", component: DefenseRegional },
  { number: 38, title: "O que a auditoria corrigiu e o que permaneceu", component: DefenseErrors },
  { number: 39, title: "Teste com pesquisadores do LAMIC", component: DefenseUsers },
  { number: 40, title: "Percepções após o uso", component: DefensePerceptions },
  { number: 41, title: "Alcance da avaliação", component: DefenseLimits },
  { number: 42, title: "Contribuição do trabalho", component: Slide21NextSteps },
  { number: 43, title: "Trabalhos futuros", component: DefenseFuture },
  { number: 44, title: "Obrigado", component: Slide22Closing },
];
