import { useLayoutEffect, useRef, useState } from "react";
import { m } from "motion/react";
import { ChatMessage } from "../components/ChatMessage";
import { Header, Slide } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
import "./agent-tools.css";

export const normalizerTools=[
 ["Consultar","options","Buscar candidatos no vocabulário"],
 ["Escolher","choose","Associar o termo à ocorrência"],
 ["Propor","suggest","Sugerir um termo ausente"],
 ["Reaproveitar","same_as","Usar uma associação já resolvida"],
];
export const auditorTools=[
 ["Inspecionar","list_rows · recall","Examinar registros e suas fontes"],
 ["Devolver","return_to_reader","Solicitar revisão da extração"],
 ["Corrigir","correct_row","Alterar uma linha com justificativa"],
 ["Decidir","confirm_row · drop_row","Confirmar ou descartar a linha"],
];
function Call({name,children,result}:{name:string;children:React.ReactNode;result?:string}){
 return <div className="agent-call"><div><code>{name}</code><small>TOOL CALL</small></div><div className="review-call-content">{children}</div>{result&&<section>{result}</section>}</div>;
}
export function reviewMessages(){return [
<><ChatMessage side="user" speaker="Programa" avatar="program"><p>Associe “AFB1” ao vocabulário de micotoxinas.</p></ChatMessage><ChatMessage side="assistant" speaker="Normalizador" avatar="normalizer"><Call name="options" result="Candidato encontrado: Aflatoxin B1">Consulta por “aflatoxin B1”.</Call></ChatMessage></>,
<><ChatMessage side="assistant" speaker="Normalizador" avatar="normalizer"><Call name="choose" result="✓ Correspondência registrada">AFB1 → <strong>Aflatoxin B1</strong></Call></ChatMessage><div className="review-outcome">Ao concluir a normalização, as linhas seguem para auditoria.</div></>,
<><ChatMessage side="user" speaker="Programa" avatar="program"><p>Confira a linha e as fontes dos valores.</p></ChatMessage><ChatMessage side="assistant" speaker="Auditor" avatar="auditor"><Call name="list_rows · recall">Registro: AFB1 em alimento felino.<br/>Consultar a linha e a tabela citada.</Call></ChatMessage><div className="audit-comparison"><div><span>NO REGISTRO</span><strong>48 amostras</strong></div><div><span>NA FONTE · FELINO</span><strong>45 amostras</strong></div></div></>,
<><ChatMessage side="assistant" speaker="Auditor" avatar="auditor"><Call name="return_to_reader" result="Questão registrada para o leitor">O total de <strong>48</strong> pertence ao grupo canino. Rever o número de amostras do grupo felino.</Call></ChatMessage><ChatMessage side="user" speaker="Programa" avatar="program"><p>Retome esta ocorrência e confira o grupo na fonte indicada.</p></ChatMessage></>,
<><ChatMessage side="assistant" speaker="Leitor" avatar="reader"><Call name="recall" result="Fonte consultada: felino 45 · canino 48">Conferir os cabeçalhos e o total de cada grupo.</Call></ChatMessage></>,
<><ChatMessage side="assistant" speaker="Leitor · correção" avatar="reader"><Call name="update_record" result="✓ Correção registrada com a fonte e o motivo">Total corrigido para <strong>45</strong>.<br/>O valor anterior pertencia ao outro grupo.</Call></ChatMessage></>,
<><ChatMessage side="user" speaker="Programa" avatar="program"><p>Confira novamente a linha corrigida.</p></ChatMessage><ChatMessage side="assistant" speaker="Auditor" avatar="auditor"><Call name="recall · confirm_row" result="✓ Linha confirmada após nova conferência">O total de <strong>45 amostras</strong> corresponde ao grupo felino na tabela.</Call></ChatMessage><div className="review-outcome">A correção e sua justificativa permanecem no histórico.</div></>
];}
export function AgentReviewCycle({step,reducedMotion=false}:{step:number;reducedMotion?:boolean}){
 const viewport=useRef<HTMLDivElement>(null);
 const flow=useRef<HTMLDivElement>(null);
 const [offset,setOffset]=useState(0);
 useLayoutEffect(()=>{setOffset(Math.max(0,(flow.current?.scrollHeight??0)-(viewport.current?.clientHeight??0)));},[step]);
 const normalizing=step<2;
 const tools=normalizing?normalizerTools:auditorTools;
 return <Slide><Header title={normalizing?"O normalizador associa os termos ao vocabulário":"O auditor confere e devolve o que precisa de revisão"} section="Solução final · agentes" number={40+step}/>
 <div className="reader-session review-session">
 <div className="reader-session-heading"><div><b>{normalizing?"Sessão do normalizador":"Auditoria e revisão com o leitor"}</b><span>{normalizing?"Descrições registradas pelo leitor":"Conferência das linhas com o artigo"}</span></div></div>
 <div className="review-chat-viewport" ref={viewport}><m.div className="review-chat" ref={flow} animate={{y:-offset}} transition={{duration:reducedMotion?0:.65,ease:"easeInOut"}}>
 {step<=1&&<><ChatMessage side="user" speaker="Programa" avatar="program"><p>Associe “AFB1” ao vocabulário de micotoxinas.</p></ChatMessage><ChatMessage side="assistant" speaker="Normalizador" avatar="normalizer"><Call name="options" result="Candidato encontrado: Aflatoxin B1">Consulta por “aflatoxin B1”.</Call></ChatMessage></>}
 {step===1&&<><ChatMessage side="assistant" speaker="Normalizador" avatar="normalizer"><Call name="choose" result="✓ Correspondência registrada">AFB1 → <strong>Aflatoxin B1</strong></Call></ChatMessage><div className="review-outcome">Ao concluir a normalização, as linhas seguem para auditoria.</div></>}
 {step>=2&&<><ChatMessage side="user" speaker="Programa" avatar="program"><p>Confira a linha e as fontes dos valores.</p></ChatMessage><ChatMessage side="assistant" speaker="Auditor" avatar="auditor"><Call name="list_rows · recall">Registro: AFB1 em alimento felino.<br/>Consultar a linha e a tabela citada.</Call></ChatMessage><div className="audit-comparison"><div><span>NO REGISTRO</span><strong>48 amostras</strong></div><div><span>NA FONTE · FELINO</span><strong>45 amostras</strong></div></div></>}
 {step>=3&&<><ChatMessage side="assistant" speaker="Auditor" avatar="auditor"><Call name="return_to_reader" result="Questão registrada para o leitor">O total de <strong>48</strong> pertence ao grupo canino. Rever o número de amostras do grupo felino.</Call></ChatMessage><ChatMessage side="user" speaker="Programa" avatar="program"><p>Retome esta ocorrência e confira o grupo na fonte indicada.</p></ChatMessage></>}
 {step>=4&&<><ChatMessage side="assistant" speaker="Leitor" avatar="reader"><Call name="recall" result="Fonte consultada: felino 45 · canino 48">Conferir os cabeçalhos e o total de cada grupo.</Call></ChatMessage></>}
 {step>=5&&<><ChatMessage side="assistant" speaker="Leitor · correção" avatar="reader"><Call name="update_record" result="✓ Correção registrada com a fonte e o motivo">Total corrigido para <strong>45</strong>.<br/>O valor anterior pertencia ao outro grupo.</Call></ChatMessage></>}
 {step===6&&<><ChatMessage side="user" speaker="Programa" avatar="program"><p>Confira novamente a linha corrigida.</p></ChatMessage><ChatMessage side="assistant" speaker="Auditor" avatar="auditor"><Call name="recall · confirm_row" result="✓ Linha confirmada após nova conferência">O total de <strong>45 amostras</strong> corresponde ao grupo felino na tabela.</Call></ChatMessage><div className="review-outcome">A correção e sua justificativa permanecem no histórico.</div></>}
 </m.div></div></div>
 <div className="agent-catalog review-catalog"><h2>Ferramentas do {normalizing?"normalizador":"auditor"}</h2><table><thead><tr><th>Operação</th><th>Ferramentas</th></tr></thead><tbody>{tools.map(([label,name,description])=><tr key={label}><th>{label}</th><td><code>{name}</code><span>{description}</span></td></tr>)}</tbody></table>
 {normalizing?<p className="reader-turn-note">Recebe as descrições extraídas, sem reler o artigo.</p>:<div className="review-cycle"><span className={step===2||step===6?"active":""}>Auditor</span><b>→</b><span className={step===3?"active":""}>Programa</span><b>→</b><span className={step===4||step===5?"active":""}>Leitor</span><p>{step===2?"O auditor compara a linha com suas fontes.":step===3?"O programa retoma o leitor com a questão apontada.":step===4?"O leitor consulta os grupos na fonte.":step===5?"Corrige a extração e devolve para conferência.":"O auditor reexamina a linha corrigida."}</p></div>}
 </div><div className="agent-example-label">Exemplo ilustrativo · erro de associação introduzido para mostrar o ciclo de revisão</div></Slide>;
}
export function NormalizerOptions(p:SlideProps){return <AgentReviewCycle step={0} reducedMotion={p.reducedMotion}/>;}
export function NormalizerChoice(p:SlideProps){return <AgentReviewCycle step={1} reducedMotion={p.reducedMotion}/>;}
export function AuditorInspect(p:SlideProps){return <AgentReviewCycle step={2} reducedMotion={p.reducedMotion}/>;}
export function AuditorReturn(p:SlideProps){return <AgentReviewCycle step={3} reducedMotion={p.reducedMotion}/>;}
export function ReaderCorrection(p:SlideProps){return <AgentReviewCycle step={4} reducedMotion={p.reducedMotion}/>;}
export function ReaderUpdate(p:SlideProps){return <AgentReviewCycle step={5} reducedMotion={p.reducedMotion}/>;}
export function AuditorConfirm(p:SlideProps){return <AgentReviewCycle step={6} reducedMotion={p.reducedMotion}/>;}
