import { EarlyPDF, EarlySplit, EarlySelect, EarlyPrepared, EarlySuccess, EarlyContext, EarlyFailure, EarlyRetry, EarlyDedup, EarlyMerge, EarlySynthesis, EarlyWrap } from "./slides/EarlyAttempts";
import { RelatedSystems } from "./slides/RelatedSystems";
import { ResearchStart, ResearchResult, ResearchSamples, ResearchMethod, ResearchCalculate, ResearchComplete } from "./slides/ResearcherDesktop";
import { OpeningFeed, OpeningAnimal, OpeningAnalysis, OpeningPublication } from "./slides/OpeningContext";
import type { SlideDefinition } from "./types";
import { Slide01Cover } from "./slides/Slide01Cover";
import { Slide02Problem } from "./slides/Slide02Problem";
import { Slide07Objective } from "./slides/Slide07Objective";
import { ExistingSolutions as DefenseRelated } from "./slides/ExistingSolutions";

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
  { number: 14, title: "Sistemas que integram extração e conferência", component: RelatedSystems },
  { number: 15, title: "Extração com rastreabilidade", component: Slide07Objective },
  { number: 16, title: "PDF recebido", component: EarlyPDF },
{ number: 17, title: "PDF dividido em trechos", component: EarlySplit },
{ number: 18, title: "Seleção de trechos úteis", component: EarlySelect },
{ number: 19, title: "Preparação da extração", component: EarlyPrepared },
{ number: 20, title: "Extração do abstract", component: EarlySuccess },
{ number: 21, title: "Extração da coleta", component: EarlyContext },
{ number: 22, title: "Segunda chamada incompleta", component: EarlyFailure },
{ number: 23, title: "Nova tentativa", component: EarlyRetry },
{ number: 24, title: "Deduplicação", component: EarlyDedup },
{ number: 25, title: "Junção das ocorrências", component: EarlyMerge },
{ number: 26, title: "Síntese", component: EarlySynthesis },
{ number: 27, title: "De pipeline a sistema", component: EarlyWrap },
];
