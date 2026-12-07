import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { m } from "motion/react";
import { Header, Slide } from "../components/SlidePrimitives";
const blocks = [
 {id:"text-001",title:"ABSTRACT",text:"Aflatoxin B1 was investigated in 17 peanut samples. Mean concentrations were measured by liquid chromatography.",color:"#174a8b"},
 {id:"text-002",title:"1. Introduction",text:"Aflatoxins are contaminants of interest in food monitoring. This study examines their occurrence in maize and peanuts.",color:"#7560a1"},
 {id:"text-003",title:"2. Materials and methods",text:"Maize and peanut samples were analysed using liquid chromatography.",color:"#287b6c"},
 {id:"table-004",title:"3. Results",text:"Mean AFB1 concentrations are summarised in Table 1.",color:"#c65c22"},
 {id:"text-005",title:"Acknowledgements",text:"The authors thank the laboratory staff for their technical assistance.",color:"#a77536"},
 {id:"text-006",title:"References",text:"Silva, A. et al. Food monitoring and aflatoxin occurrence. Food Research, 2025.",color:"#687b91"},
];
function Block({index,showMissingContext=false}:{index:number;showMissingContext?:boolean}) {const b=blocks[index];return <><h3>{b.title}</h3><p>{index===0&&showMissingContext?<>Aflatoxin B1 was investigated in <mark className="extraction-source-highlight">17 peanut samples</mark>. Mean concentrations were measured by liquid chromatography.</>:b.text}</p>{index===3&&<table><thead><tr><th>Food</th><th>Mean (µg/kg)</th></tr></thead><tbody><tr><td>Maize</td><td>2.40</td></tr><tr><td>Peanuts</td><td>3.80</td></tr></tbody></table>}</>;}
export function PipelinePdfReading({split,select=false,stagePrepared=false,extract=0,reducedMotion}:{split:boolean;select?:boolean;stagePrepared?:boolean;extract?:number;reducedMotion:boolean}) {
 const area=useRef<HTMLDivElement>(null);const paper=useRef<HTMLDivElement>(null);
 const [rects,setRects]=useState<{x:number;y:number;width:number;height:number}[]>([]);
 useLayoutEffect(()=>{const p=paper.current!;const root=p.getBoundingClientRect();const scale=root.width/p.offsetWidth;setRects(Array.from(p.querySelectorAll<HTMLElement>("[data-reading-block]")).map(el=>{const r=el.getBoundingClientRect();return{x:(r.left-root.left)/scale,y:(r.top-root.top)/scale,width:r.width/scale,height:r.height/scale};}));},[]);
 const [reviewed,setReviewed]=useState(0);
 const [removed,setRemoved]=useState(0);
 useEffect(()=>{setReviewed(select&&reducedMotion?6:0);setRemoved(select&&reducedMotion?6:0);if(!select||reducedMotion)return;const timers=blocks.flatMap((_,i)=>[setTimeout(()=>setReviewed(i+1),450+i*950),setTimeout(()=>setRemoved(i+1),950+i*950)]);return()=>timers.forEach(clearTimeout);},[select,reducedMotion]);
 const [response,setResponse]=useState(false);
 useEffect(()=>{setResponse(reducedMotion);if(!extract)return;const timer=setTimeout(()=>setResponse(true),2500);return()=>clearTimeout(timer);},[extract,reducedMotion]);
 const prepared=stagePrepared||extract>0;
 const paperX=prepared?-450:split?30:380;
 const ys=[105,161,217,273,367,423];
 const paperScale=split?.82:1;
 function movingBlock(i:number){const r=rects[i];const useful=[0,2,3].includes(i);const rejected=(select&&!useful&&removed>i)||(prepared&&!useful);const marked=select&&reviewed>i;const delay=reducedMotion?0:0.8+i*1.35;const d=reducedMotion?0:.85;
 const sending=extract>0&&i===(extract===1?0:extract===2?2:3);
 const targetX=rejected?1550:prepared?(sending?490:115):495;
 const targetY=prepared?(sending?265:({0:125,2:230,3:330}[i]??ys[i])):ys[i];
 const targetWidth=prepared?(sending?310:300):650;
 return <div key={blocks[i].id} data-reading-block className="reading-slot" style={r?{height:r.height}:undefined}>
 <m.div className="reading-moving" initial={false} style={{position:r?"absolute":"relative",zIndex:split?10:1}} animate={split&&r?{x:(targetX-paperX)/paperScale-r.x,opacity:rejected?0:1,rotate:rejected?6:0,y:(targetY-91)/paperScale-r.y,width:targetWidth/paperScale,fontSize:10/paperScale,backgroundColor:"#ffffff",padding:"7px 12px"}:{x:0,y:0,opacity:1,rotate:0,width:r?.width,fontSize:7,backgroundColor:"#ffffff00",padding:"3px"}} transition={{duration:reducedMotion?0:prepared?.85:select?.4:d,delay:split&&!select&&!prepared&&!reducedMotion?delay+.35:0,ease:[.4,0,.2,1]}}>
 <m.span className="reading-id" style={{color:blocks[i].color,background:"white"}} initial={false} animate={{opacity:split?1:0,left:sending?3:split?-100:3,top:sending?-18:split?9:-15}} transition={{opacity:{duration:reducedMotion?0:.2,delay:split&&!select&&!prepared?delay:0},left:{duration:d,delay:split&&!select&&!prepared&&!reducedMotion?delay+.35:0},top:{duration:d,delay:split&&!select&&!prepared&&!reducedMotion?delay+.35:0}}}>{blocks[i].id}</m.span><Block index={i} showMissingContext={extract>=3&&response}/>{i===0&&extract>=3&&response&&<span className="extraction-source-caption">Total encontrado antes · fora desta chamada</span>}
 <m.span className="reading-outline" aria-hidden="true" style={{borderColor:blocks[i].color}} initial={false} animate={{clipPath:split?"inset(0% 0% 0% 0%)":"inset(0% 100% 0% 0%)",opacity:split?1:0}} transition={{duration:reducedMotion?0:.3,delay:split&&!select&&!prepared?delay:0}}/>
 {marked&&!prepared&&<m.div className={`reading-verdict ${useful?"useful":"useless"}`} initial={{opacity:0,scale:.55,y:5}} animate={{opacity:1,scale:1,y:0}} transition={{duration:reducedMotion?0:.25,type:"spring",bounce:.35}}><span>{useful?"Útil":"Inútil"}</span><b aria-label={useful?"Selecionado":"Descartado"}><svg viewBox="0 0 24 24" aria-hidden="true">{useful?<path d="m5 12 4 4L19 6"/>:<path d="m6 6 12 12M18 6 6 18"/>}</svg></b></m.div>}

 </m.div></div>;}
 return <Slide><Header title="Primeiras tentativas: um pipeline de extração" section="Evolução do desenvolvimento" number={16}/>
 <div className={`early-window reading-window ${prepared?"extraction-ready":""}`} ref={area}>
 <div className="early-titlebar"><span className="early-app-icon">▦</span><strong>Extração de micotoxinas</strong><span className="early-file">artigo.pdf</span><span className="early-window-buttons">−　□　×</span></div>
 <div className="early-toolbar">{prepared?(extract?(response?"Resposta recebida · conferência pelo programa":"Enviando trecho e instruções ao modelo…"):"Trechos preparados · avance para iniciar a extração"):select?(removed===6?"Seleção concluída · 3 trechos seguem para a extração":`Avaliando utilidade · trecho ${Math.max(reviewed,1)} de 6`):split?"Reconstruindo a ordem de leitura":"PDF carregado"}<span className="early-call">{prepared?"Extração":select?"Seleção de trechos":"Leitura do PDF"}</span></div>
 <m.div ref={paper} className={`reading-paper ${split?"reading-split":""}`} initial={false} animate={{x:paperX,scale:paperScale}} transition={{duration:reducedMotion?0:.65}}>
 <div className="reading-journal">ScienceDirect <b>Food Research</b></div><small>Research article</small><h2>Aflatoxin B1 occurrence in maize and peanut samples</h2><div className="reading-authors">A. Silva · B. Costa · C. Santos<br/><i>Department of Food Science · Research Laboratory</i></div>
 <div className="reading-abstract">{movingBlock(0)}</div>
 <div className="reading-cols"><div>{[1,2].map(movingBlock)}</div><div>{[3,4,5].map(movingBlock)}</div></div>
 <footer>Food Research · 2026 <span>1</span></footer></m.div>
 {split&&!prepared&&<div className="reading-list-title">{select?"Seleção de trechos":"Ordem de leitura"} <span>{select?"Úteis à extração de dados de ocorrência":"IDs atribuídos pelo programa"}</span></div>}

 {prepared&&<>
 <m.div className="extraction-queue-title" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:reducedMotion?0:.75}}>Trechos úteis</m.div>
 <m.div className="extraction-workspace" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:reducedMotion?0:.7,duration:.4}}>
 <div className="extraction-input-title">CHAMADA AO MODELO</div>
 <div className="extraction-rules"><b>Prompt + regras</b><p>Extrair ocorrências de AFB1.<br/>Informar produto, amostras e média.<br/>Responder no formato definido.</p></div>
 <div className="extraction-slot">{extract?"":"Aguardando o primeiro trecho"}</div>
 <svg className="extraction-flow" viewBox="0 0 40 30" aria-hidden="true"><path d="M2 15h31m-8-7 8 7-8 7" fill="none" stroke="#7899bf" strokeWidth="2"/></svg>
 <div className={`extraction-llm ${extract&&!response?"processing":""}`}><img src="./assets/platforms/deepseek.png" alt="DeepSeek"/><div><strong>DeepSeek</strong><span>Modelo de código aberto</span></div><small>{extract?(response?"Resposta gerada":"Processando…"):"Pronto para receber"}</small></div>
 <div className={`extraction-response ${extract>=3&&response?"warning":""}`} aria-busy={extract>0&&!response}><b>{extract>0&&!response?<span className="extraction-spinner" aria-hidden="true"/>:response&&extract>0?<span>{extract<3?"✓":"!"}</span>:null}{extract<3?"Contexto extraído":"Extração dos resultados"}</b>{extract>0&&response?<dl><dt>Micotoxina</dt><dd>{extract===2?"Não informada":"AFB1"}</dd><dt>Produto</dt><dd>{extract===2?"Milho e amendoim":"Amendoim"}</dd><dt>Amostras</dt><dd className={extract>=3?"field-alert":""}>{extract===1?"17":"Não informado"}</dd><dt>{extract<3?"Método":"Média"}</dt><dd>{extract<3?"Cromatografia líquida":"3,80 µg/kg"}</dd></dl>:extract>0?<div className="extraction-loading" role="status"><span>Aguardando resposta…</span>{["Micotoxina","Produto","Amostras",extract<3?"Método":"Média"].map(label=><div key={label}><span>{label}</span><i/></div>)}</div>:<p>Aguardando início da extração.</p>}{extract===4&&response&&<div className="extraction-retry-action"><span aria-hidden="true">↻</span><div><strong>Nova tentativa solicitada</strong><small>Total de amostras ausente</small></div></div>}</div>
 </m.div>


 </>}

 <div className="early-pipeline">{["Leitura do PDF","Seleção de trechos","Extração","Deduplicação","Síntese"].map((name,i)=><div key={name} className={`early-process ${i===(prepared?2:select?1:0)?"active":""}`}><small>0{i+1}</small><b>{name}</b>{i<4&&<span className="early-process-arrow">›</span>}</div>)}</div>
 </div></Slide>;
}
