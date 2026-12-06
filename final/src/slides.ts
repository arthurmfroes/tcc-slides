import type { SlideDefinition } from "./types";
import { Slide01Cover } from "./slides/Slide01Cover";
import { Slide02Problem } from "./slides/Slide02Problem";
import { OpeningFeed, OpeningAnimal, OpeningAnalysis, OpeningPublication } from "./slides/OpeningContext";
import { ResearchStart, ResearchSamples, ResearchMethod, ResearchResult, ResearchCalculate, ResearchComplete } from "./slides/ResearcherDesktop";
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
];
