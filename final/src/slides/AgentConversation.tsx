import { useLayoutEffect, useRef } from "react";
import { AnimatePresence, m } from "motion/react";
import { Header, Slide } from "../components/SlidePrimitives";
import { readerMessages, readerTools } from "./AgentToolsOverview";
import { reviewMessages, normalizerTools, auditorTools } from "./AgentReviewCycle";

export function AgentConversation({step,reducedMotion=false}:{step:number;reducedMotion?:boolean}){
 const viewport=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{
  const chat=viewport.current;
  if(chat) chat.scrollTo({top:chat.scrollHeight,behavior:reducedMotion?"instant":"smooth"});
 },[step,reducedMotion]);
 const role=step<7||step===11||step===12?"leitor":step<9?"normalizador":"auditor";
 const title=step<7?"O leitor consulta, registra e continua":step<9?"O normalizador associa os termos ao vocabulário":"O auditor confere e devolve o que precisa de revisão";
 const tools=role==="leitor"?readerTools:role==="normalizador"?normalizerTools:auditorTools;
 const messages=[...readerMessages(),...reviewMessages()];
 const duration=reducedMotion?0:.45;
 return <Slide><Header title="" section="Solução final · agentes" number={33+step}/>
 <AnimatePresence initial={false}><m.h1 key={title} className="slide-title" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration}}>{title}</m.h1></AnimatePresence>
 <div className="reader-session review-session">
 <div className="reader-session-heading"><div><b>Extração e conferência</b><span>Leitor, normalizador e auditor · coordenação pelo programa</span></div></div>
 <div className="review-chat-viewport native-chat-scroll" ref={viewport} onClick={event=>event.stopPropagation()} onTouchStart={event=>event.stopPropagation()} onTouchEnd={event=>event.stopPropagation()}><div className="review-chat continuous-chat">
 {messages.slice(0,step+1).map((message,i)=><div className="conversation-step" key={i}>{message}</div>)}
 </div></div></div>
 <AnimatePresence initial={false}><m.div key={role} className="agent-catalog" initial={{opacity:0,x:14}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-14}} transition={{duration}}>
 <h2>Ferramentas do {role}</h2><table><thead><tr><th>Operação</th><th>Ferramentas</th></tr></thead><tbody>{tools.map(([label,name,description])=><tr key={name}><th>{label}</th><td><code>{name}</code><span>{description}</span></td></tr>)}</tbody></table>

 </m.div></AnimatePresence>
 <div className="conversation-status"><span className={step===10?"active":""}>Programa</span>{["leitor","normalizador","auditor"].map(r=><span key={r} className={step!==10&&role===r?"active":""}>{r[0].toUpperCase()+r.slice(1)}</span>)}</div>
 <div className="agent-example-label">Exemplo ilustrativo · chamadas resumidas · sessões coordenadas pelo programa</div>
 </Slide>;
}
