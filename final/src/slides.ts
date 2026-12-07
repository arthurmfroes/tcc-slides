import { CasesOverview, CaseNamibia, CaseRibeirao, CaseCoffee, CaseProvinces, CaseLuan, UserStudy, UserPerceptions, UserDifficulties, UserRework, EvaluationLimits, FinalContribution, FutureDirections } from "./slides/FinalEvaluation";
import { Slide22Closing } from "./slides/Slide22Closing";
import { NormalizerOptions, NormalizerChoice, AuditorInspect, AuditorReturn, ReaderCorrection, ReaderUpdate, AuditorConfirm } from "./slides/AgentReviewCycle";
import { AgentToolsOverview, AgentRecall, AgentToolResult, AgentEvidence, AgentTurnEnd, AgentContinue, AgentResolved } from "./slides/AgentToolsOverview";
import { DocumentPreparationOverview } from "./slides/DocumentPreparationOverview";
import { FinalSolutionIntro } from "./slides/FinalSolutionIntro";
import { EarlyPDF, EarlySplit, EarlySelect, EarlyPrepared, EarlySuccess, EarlyContext, EarlyFailure, EarlyRetry, EarlyDedup, EarlyMerge, EarlySynthesis, EarlyWrap } from "./slides/EarlyAttempts";
import { RelatedSystems } from "./slides/RelatedSystems";
import { ResearchStart, ResearchResult, ResearchSamples, ResearchMethod, ResearchCalculate, ResearchComplete } from "./slides/ResearcherDesktop";
import { OpeningFeed, OpeningAnimal, OpeningAnalysis, OpeningPublication } from "./slides/OpeningContext";
import type { SlideDefinition } from "./types";
import { Slide01Cover } from "./slides/Slide01Cover";
import { Slide02Problem } from "./slides/Slide02Problem";
import { Slide07Objective } from "./slides/Slide07Objective";
import { TablesOriginal, TablesDocling, TablesVision } from "./slides/TablePreparation";
import { Slide16Interface } from "./slides/Slide16Interface";
import { Slide17Evaluation } from "./slides/Slide17Evaluation";
import { Slide18Coverage } from "./slides/Slide18Coverage";
import { Slide19FieldCorrespondence } from "./slides/Slide19FieldCorrespondence";

import { DefenseRelated } from "./slides/DefenseSlides";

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
  { number: 28, title: "Solução final", component: FinalSolutionIntro },
  { number: 29, title: "Preparação do documento com Docling", component: DocumentPreparationOverview },
  { number: 30, title: "Preparação: tabela original", component: TablesOriginal },
  { number: 31, title: "Preparação: conversão pelo Docling", component: TablesDocling },
  { number: 32, title: "Preparação: reconstrução pela IA", component: TablesVision },
  { number: 33, title: "Os agentes operam por ferramentas", component: AgentToolsOverview },
  { number: 34, title: "Leitor consulta uma tabela", component: AgentRecall },
  { number: 35, title: "Ferramenta devolve o conteúdo", component: AgentToolResult },
  { number: 36, title: "Leitor registra a evidência", component: AgentEvidence },
  { number: 37, title: "Leitor registra OTA", component: AgentTurnEnd },
  { number: 38, title: "Programa verifica as pendências", component: AgentContinue },
  { number: 39, title: "Programa libera a leitura", component: AgentResolved },
  { number: 40, title: "Normalizador consulta vocabulário", component: NormalizerOptions },
  { number: 41, title: "Normalizador escolhe termo", component: NormalizerChoice },
  { number: 42, title: "Auditor confere fontes", component: AuditorInspect },
  { number: 43, title: "Auditor devolve ao leitor", component: AuditorReturn },
  { number: 44, title: "Leitor corrige ocorrência", component: ReaderCorrection },
  { number: 45, title: "Leitor aplica correção", component: ReaderUpdate },
  { number: 46, title: "Auditor confirma correção", component: AuditorConfirm },
  { number: 47, title: "Como conferir um valor extraído?", component: Slide16Interface },
  { number: 48, title: "Como comparamos com a catalogação do LAMIC?", component: Slide17Evaluation },
  { number: 49, title: "226 ocorrências encontradas nos dois conjuntos", component: Slide18Coverage },
  { number: 50, title: "Correspondência por campo", component: Slide19FieldCorrespondence },
  { number: 51, title: "Por que havia registros sem par?", component: CasesOverview },
  { number: 52, title: "Cereais da Namíbia", component: CaseNamibia },
  { number: 53, title: "Alimentos em Ribeirão Preto", component: CaseRibeirao },
  { number: 54, title: "Café da Tunísia", component: CaseCoffee },
  { number: 55, title: "Trigo por província", component: CaseProvinces },
  { number: 56, title: "Trigo de 2021–2022", component: CaseLuan },
  { number: 57, title: "Teste com pesquisadores do LAMIC", component: UserStudy },
  { number: 58, title: "Percepções após o uso", component: UserPerceptions },
  { number: 59, title: "Conclusão e dificuldades", component: UserDifficulties },
  { number: 60, title: "Aproveitamento dos registros", component: UserRework },
  { number: 61, title: "Limitações da avaliação", component: EvaluationLimits },
  { number: 62, title: "Contribuição do trabalho", component: FinalContribution },
  { number: 63, title: "Trabalhos futuros", component: FutureDirections },
  { number: 64, title: "Obrigado", component: Slide22Closing },
];
