import type { ReactNode } from "react";
import "../slides/existing-solutions.css";

export function ChatMessage({side,speaker,avatar,children}:{side:"user"|"assistant";speaker:string;avatar:"lamic"|"robot"|"program"|"reader"|"normalizer"|"auditor";children:ReactNode}){
 const labels={lamic:"LAMIC",robot:"Agente",program:"Programa",reader:"Leitor",normalizer:"Normalizador",auditor:"Auditor"};
 const icon=<div className={`chat-avatar chat-${avatar==="lamic"?"lamic":avatar==="robot"?"robot":avatar==="program"?"program":avatar}-avatar`} aria-label={labels[avatar]}>
 {avatar==="lamic"?<img src="./assets/platforms/lamic.png" alt="LAMIC"/>:<svg viewBox="0 0 40 40" aria-hidden="true">
 {avatar==="reader"?<><path d="M20 11v23M5 9q8-3 15 2 7-5 15-2v22q-8-3-15 3-7-6-15-3Z"/><path d="M9 16l7 2m-7 4 7 2m9-6 6-2m-6 8 6-2"/></>:
 avatar==="normalizer"?<><path d="M5 8h14l15 15-11 11L5 16Z"/><circle cx="12" cy="13" r="2"/><path d="m19 22 4 4 7-7"/></>:
 avatar==="auditor"?<><circle cx="17" cy="17" r="11"/><path d="m25 25 10 10M11 17l4 4 8-8"/></>:
 avatar==="robot"?<><path d="M20 7v5M8 22H4m28 0h4"/><circle cx="20" cy="5" r="2"/><rect x="8" y="12" width="24" height="22" rx="6"/><circle cx="15" cy="21" r="2"/><circle cx="25" cy="21" r="2"/><path d="M15 28h10"/></>:
 <><rect x="4" y="7" width="32" height="25" rx="4"/><path d="M4 14h32M11 20l5 4-5 4m10 0h8"/></>}
 </svg>}
 </div>;
 const bubble=<div className={side==="user"?"chat-user-message":"chat-bot-message"}><span className="chat-speaker">{speaker}</span>{children}</div>;
 return <div className={side==="user"?"chat-user-row":"chat-answer"}>{side==="user"?<>{bubble}{icon}</>:<>{icon}{bubble}</>}</div>;
}
