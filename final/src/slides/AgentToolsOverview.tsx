import { useLayoutEffect, useRef, useState } from "react";
import { m } from "motion/react";
import { ChatMessage } from "../components/ChatMessage";
import { Header, Slide } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
import "./agent-tools.css";

export const readerTools=[
 ["Consultar","recall","Recuperar conteúdo e fontes"],
 ["Localizar","find_record","Procurar uma ocorrência já registrada"],
 ["Registrar","add_group · add_record","Criar grupos e ocorrências"],
 ["Documentar","add_evidence","Vincular um valor à sua fonte"],
 ["Corrigir","update_record","Revisar dados com justificativa"],
 ["Planejar","declare_table · add_pending","Declarar a tabela e registrar pendências"],
];
export function readerMessages(){
 return [
 <ChatMessage side="user" speaker="Programa" avatar="program"><p>Leia <code>table-002</code> e registre as ocorrências.</p></ChatMessage>,
 <ChatMessage side="assistant" speaker="Leitor · consulta" avatar="reader"><div className="agent-call"><div><code>recall</code><small>TOOL CALL</small></div><pre>{'{ "id": "table-002" }'}</pre><section>Recorte retornado · médias das positivas</section></div><div className="evidence-preview"><b>Alimento felino · µg/kg</b><span>AFB1 <strong>2,97</strong></span><span>OTA <strong>5,49</strong></span></div></ChatMessage>,
 <ChatMessage side="assistant" speaker="Leitor · declaração da tabela" avatar="reader"><div className="agent-call"><div><code>declare_table</code><small>TOOL CALL</small></div><p className="agent-call-summary">Grupos, micotoxinas e campos identificados nos cabeçalhos.</p><section>Programa enumera as combinações a tratar</section></div><div className="pending-preview"><span>○ AFB1 · felino · média</span><span>○ OTA · felino · média</span></div></ChatMessage>,
 <ChatMessage side="assistant" speaker="Leitor · registro da evidência" avatar="reader"><div className="agent-call"><div><code>add_evidence</code><small>TOOL CALL</small></div><p className="agent-call-summary"><strong>AFB1 · média 2,97 µg/kg</strong><br/>Fonte: célula da tabela</p><section>✓ Evidência registrada</section></div><div className="pending-preview"><span className="resolved">✓ AFB1 · felino · média</span><span>○ OTA · felino · média</span></div></ChatMessage>,
 <ChatMessage side="assistant" speaker="Leitor · continuação" avatar="reader"><div className="agent-call"><div><code>add_evidence</code><small>TOOL CALL</small></div><p className="agent-call-summary"><strong>OTA · média 5,49 µg/kg</strong><br/>Fonte: célula da tabela</p><section>✓ Evidência registrada</section></div><div className="pending-preview"><span className="resolved">✓ AFB1 · felino · média</span><span className="resolved">✓ OTA · felino · média</span></div></ChatMessage>,
 <ChatMessage side="user" speaker="Programa · verificação" avatar="program"><p>Conferindo as combinações declaradas para <code>table-002</code>.</p><div className="pending-preview"><span className="resolved">✓ AFB1 · felino · média</span><span className="resolved">✓ OTA · felino · média</span></div></ChatMessage>,
 <ChatMessage side="user" speaker="Programa · leitura liberada" avatar="program"><p>Todas as combinações deste recorte foram tratadas. A leitura pode seguir para o próximo trecho.</p></ChatMessage>
 ];
}
export function AgentToolsConversation({step,reducedMotion=false}:{step:number;reducedMotion?:boolean}){
 const viewport=useRef<HTMLDivElement>(null);
 const flow=useRef<HTMLDivElement>(null);
 const [offset,setOffset]=useState(0);
 useLayoutEffect(()=>{setOffset(Math.max(0,(flow.current?.scrollHeight??0)-(viewport.current?.clientHeight??0)));},[step]);
 const messages=readerMessages();
 return <Slide><Header title="O leitor consulta, registra e continua" section="Solução final · agentes" number={33+step}/>
 <div className="reader-session">
 <div className="reader-session-heading"><div><b>Sessão do agente leitor</b><span>Instruções do programa e chamadas de ferramentas</span></div><strong>{step>=5?"Verificação":"Leitura"}</strong></div>
 <div className="reader-chat-viewport" ref={viewport}><m.div ref={flow} animate={{y:-offset}} transition={{duration:reducedMotion?0:.65,ease:"easeInOut"}}>
 {messages.slice(0,step+1).map((message,index)=><m.div className="reader-message" key={index} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:reducedMotion?0:.35}}>{message}</m.div>)}
 </m.div></div>
 </div>
 <div className="agent-catalog"><h2>Ferramentas do leitor</h2>
 <table><thead><tr><th>Operação</th><th>Ferramentas</th></tr></thead><tbody>{readerTools.map(([label,name,description])=><tr key={label}><th>{label}</th><td><code>{name}</code><span>{description}</span></td></tr>)}</tbody></table>
 <p className="reader-turn-note">{step>=5?"A tabela só é encerrada após tratar as combinações declaradas.":"O leitor resolve as pendências por chamadas de ferramentas."}</p>
 </div>
 <div className="agent-example-label">Exemplo ilustrativo · recorte de dois campos da tabela · chamadas resumidas</div>
 </Slide>;
}
export function AgentToolsOverview(p:SlideProps){return <AgentToolsConversation step={0} reducedMotion={p.reducedMotion}/>;}
export function AgentRecall(p:SlideProps){return <AgentToolsConversation step={1} reducedMotion={p.reducedMotion}/>;}
export function AgentToolResult(p:SlideProps){return <AgentToolsConversation step={2} reducedMotion={p.reducedMotion}/>;}
export function AgentEvidence(p:SlideProps){return <AgentToolsConversation step={3} reducedMotion={p.reducedMotion}/>;}
export function AgentTurnEnd(p:SlideProps){return <AgentToolsConversation step={4} reducedMotion={p.reducedMotion}/>;}
export function AgentContinue(p:SlideProps){return <AgentToolsConversation step={5} reducedMotion={p.reducedMotion}/>;}

export function AgentResolved(p:SlideProps){return <AgentToolsConversation step={6} reducedMotion={p.reducedMotion}/>;}
