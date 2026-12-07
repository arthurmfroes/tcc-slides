import { useEffect, useState } from "react";
import { m } from "motion/react";
import { Header, Slide } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
import "./early-attempts.css";
import { PipelineFinish } from "./PipelineFinish";
import { PipelinePdfReading } from "./PipelinePdfReading";

const pieces = [
  { title: "Trecho 02 · resultados", text: "AFB1 · milho · 20 amostras · 4 positivas", color: "#174a8b" },
  { title: "Trecho 03 · resultados", text: "AFB1 · amendoim · 6 positivas", color: "#c65c22" },
  { title: "Trecho 01 · coleta", text: "Amendoim: 17 amostras", color: "#407a70" },
];
const labels = ["PDF carregado", "Seleção dos trechos úteis à extração", "Chamada 1 · resultado aceito", "Chamada 2 · extração incompleta", "Nova tentativa · contexto ainda separado"];
export function EarlyAttempts({step:phase, reducedMotion}: {step:number; reducedMotion:boolean}) {
  const step=phase>1?phase-1:phase;
  const [settled,setSettled] = useState(reducedMotion);
  useEffect(()=>{setSettled(reducedMotion);const timer=setTimeout(()=>setSettled(true),reducedMotion?0:step===1?6400:2600);return()=>clearTimeout(timer);},[step,reducedMotion]);
  const duration = reducedMotion ? 0 : 1.1;
  if (phase<=10) return <>
    {phase>=8&&<PipelineFinish synthesis={phase===10} merge={phase>=9} reducedMotion={reducedMotion}/>}
    <div style={{position:"absolute",inset:0,zIndex:phase>=8?2:1,pointerEvents:phase>=8?"none":undefined,clipPath:phase>=8?"inset(201px 45px 120px 45px)":undefined}}>
      <m.div initial={false} animate={{x:phase>=8?-1400:0}} transition={{duration:reducedMotion?0:1.15,ease:[.4,0,.2,1]}} style={{position:"absolute",inset:0}}>
        <PipelinePdfReading split={phase>=1} select={phase===2} stagePrepared={phase>=3} extract={Math.min(4,Math.max(0,phase-3))} reducedMotion={reducedMotion}/>
      </m.div>
    </div>
  </>;
  if (phase === 11) return <Slide>
    <Header title="Do pipeline ao sistema de agentes" section="Evolução do desenvolvimento" number={27}/>
    <div className="evolution-comparison">
      <div className="evolution-panel"><small>PRIMEIRAS TENTATIVAS</small><h2>Etapas fixas</h2>
        <div className="evolution-chain">{["Extrair","Deduplicar","Sintetizar"].map((label,i)=><div key={label}><b>{label}</b>{i<2&&<span>↓</span>}</div>)}</div>
        <p>Chamadas independentes,<br/>na sequência definida pelo programa.</p>
      </div>
      <div className="evolution-panel final"><small>VERSÃO FINAL</small><h2>Agentes em sessões coordenadas</h2>
        <div className="evolution-agent"><svg viewBox="0 0 180 180" role="img" aria-label="Agente em ciclo de consulta, ação e revisão">
        <path d="M40 43A65 65 0 1 1 27 108" fill="none" stroke="#ed6b23" strokeWidth="6" strokeLinecap="round"/>
        <path d="m23 129 3-24 23 7" fill="none" stroke="#ed6b23" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="48" y="57" width="85" height="67" rx="18" fill="#e7effa" stroke="#174a8b" strokeWidth="4"/>
        <path d="M90 57V44M39 79v24m103-24v24" fill="none" stroke="#174a8b" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="90" cy="40" r="5" fill="#ed6b23"/>
        <circle cx="72" cy="84" r="6" fill="#174a8b"/><circle cx="109" cy="84" r="6" fill="#174a8b"/>
        <path d="M74 105h32" stroke="#174a8b" strokeWidth="4" strokeLinecap="round"/>
      </svg></div>
        <p>Consultar, registrar e corrigir<br/>ao longo da execução.</p>
      </div>
    </div>
    <div className="evolution-closing"><div><strong>A arquitetura mudou. O título também.</strong><span>De pipeline de extração a sistema rastreável.</span></div><div className="evolution-emoji"><svg viewBox="0 0 250 250" role="img" aria-label="Rostinho sorrindo com olhos apertados e uma gota de suor"><defs><radialGradient id="early-face" cx="38%" cy="30%" r="75%"><stop stopColor="#ffe9a5"/><stop offset="1" stopColor="#f5b544"/></radialGradient><linearGradient id="early-sweat" x2=".8" y2="1"><stop stopColor="#a9e1ff"/><stop offset="1" stopColor="#4a9bce"/></linearGradient></defs><ellipse cx="124" cy="222" rx="77" ry="12" fill="#e7edf5"/><circle cx="120" cy="123" r="91" fill="url(#early-face)" stroke="#e5a33d" strokeWidth="2"/><path d="m69 88 22 17-22 16m102-33-22 17 22 16" fill="none" stroke="#614127" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/><path d="M74 143q46 12 92 0c-7 58-83 58-92 0Z" fill="#614127"/><path d="M80 147q40 9 80 0l-6 15q-34 7-68 0Z" fill="white"/><path d="M201 37c-1 25-30 43-26 63 5 27 43 22 46 0 2-17-14-38-20-63Z" fill="url(#early-sweat)" stroke="#4389b6" strokeWidth="2"/><path d="M188 91q-5 11 1 16" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round"/></svg></div></div>
  </Slide>;
  return <Slide>
    <Header title="Primeiras tentativas: um pipeline de extração" section="Evolução do desenvolvimento" number={16}/>
    <div className={`early-window early-step-${step} ${step>=3&&settled?"show-problem":""}`}>
      <div className="early-titlebar"><span className="early-app-icon">▦</span><strong>Extração de micotoxinas</strong><span className="early-file">artigo.pdf</span><span className="early-window-buttons">−　□　×</span></div>
      <div className="early-toolbar"><span className={settled?"early-status-done":"early-status-busy"}>{settled?"✓":"◌"}</span>{step>=2&&!settled?"Enviando trecho e instruções ao modelo…":labels[step]}<span className="early-call">{step>=2?`Requisição ${step===2?"01":"02"} · ${step===4?"nova tentativa":"sem histórico anterior"}`:"Pré-processamento"}</span></div>
      <m.div className="early-paper" initial={false} animate={{opacity:step<=1?1:0,x:step===0?365:0,scale:step===0?1:.72}} transition={{duration}}>
        <div className="early-journal-top">Contents lists available at ScienceDirect</div>
        <div className="early-publisher">ScienceDirect <span>Food Research</span></div>
        <div className="early-paper-type">Research article</div>
        <h2>Aflatoxin B1 occurrence in maize and peanut samples</h2><p>A. Silva · B. Costa · C. Santos</p>
        <div className="early-paper-affiliation">Department of Food Science · Research Laboratory</div>
        <div className="early-abstract"><b>ABSTRACT</b><span>Aflatoxin B1 was investigated in food samples. Occurrence and concentration were assessed using chromatographic analysis.</span></div>
        <div className="early-columns"><div><h3>1. Introduction</h3><p>Aflatoxins are contaminants of interest in food monitoring. This study examines their occurrence in maize and peanuts.</p><div className="early-paper-lines"/><h3>2. Materials and methods</h3><p>Seventeen peanut samples were collected. Analysis used liquid chromatography.</p><div className="early-paper-lines"/></div><div><h3>3. Results</h3><p>AFB1 was detected in both food groups. Results are summarised in Table 1.</p><table><thead><tr><th>Food</th><th>N</th><th>Positive</th></tr></thead><tbody><tr><td>Maize</td><td>20</td><td>4</td></tr><tr><td>Peanuts</td><td>—</td><td>6</td></tr></tbody></table><h3>Acknowledgements</h3><div className="early-paper-lines"/><h3>References</h3><div className="early-paper-lines"/></div></div>
        <div className="early-paper-footer">Food Research · 2026<span>1</span></div>
      </m.div>
      {pieces.map((piece,i)=>{
        const selected=step>=2&&(step===2?i===0:i===1);
        return <m.div key={piece.title} className={`early-piece ${i===2&&step>=3&&settled?"problem-source":""}`} style={{borderColor:piece.color}} initial={false} animate={{x:step===1&&!reducedMotion?[i===2?40:175,350]:step===0?432:selected?372:32,y:step===1&&!reducedMotion?[i===2?290:245+i*18,153+(i===2?0:i+1)*87]:step===0?223+i*62:selected?244:153+i*87,width:step===0?306:step===1?284:selected?259:284,opacity:step===0?0:step>=3&&settled&&i===2?1:step>=2&&!selected?.65:1,scale:1}} transition={{duration,delay:step===1&&!reducedMotion?1.1+(i===2?0:i+1)*.65:0}}><strong style={{color:piece.color}}>{piece.title}</strong><span>{i===2?<><span className="source-prefix">Amendoim: </span><mark>17 amostras</mark></>:piece.text}</span></m.div>;
      })}
      {step>=1&&<m.div className="early-queue-label" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:duration}}>{step===1?"✓ Trechos selecionados":"Trechos do artigo"}</m.div>}
      {step===1&&<>
        <div className="early-filter-title">O trecho ajuda a catalogar<br/>os resultados do estudo?</div>
        <div className="early-filter-icon"><svg viewBox="0 0 90 90" aria-hidden="true"><path d="M12 18h66L55 48v24l-20-9V48Z" fill="#e3edf9" stroke="#174a8b" strokeWidth="3"/></svg><b>Seleção de relevância</b></div>
        {["Agradecimentos","Referências bibliográficas"].map((text,i)=><m.div key={text} className="early-rejected-piece" initial={{x:175,y:310+i*20,opacity:0,rotate:0}} animate={reducedMotion?{x:900,y:360,opacity:0}:{x:[175,790,900],y:[310+i*20,165+i*90,365],opacity:[0,1,0],rotate:[0,0,12]}} transition={{duration:reducedMotion?0:2.2,delay:reducedMotion?0:3.2+i*.65,times:[0,.55,1]}}><strong>{text}</strong><span>Sem dados de ocorrência para catalogar</span></m.div>)}
        <div className="early-discard"><svg viewBox="0 0 80 80" aria-hidden="true"><path d="M22 25h36l-3 44H25Zm-6 0h48M31 16h18v9M33 35v23m14-23v23" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg><b>Descartados</b><span>{settled?"2 trechos fora da extração":"Trechos sem informação útil"}</span></div>
      </>}
      <div className="early-request" style={{opacity:step>=1?1:0}}><div className="early-request-label">ENTRADA DA CHAMADA</div><div className="early-prompt"><b>Prompt + regras</b><span>Campos · unidades · grupos<br/>Exclusões · fontes · formato…</span></div></div>
      <svg className="early-connections" viewBox="0 0 1192 330" aria-hidden="true"><path d="M640 220H693m-7-5 7 5-7 5M887 220h28m-7-5 7 5-7 5" fill="none" stroke="#8ba3bf" strokeWidth="2"/></svg>
      <div className={`early-model ${step>=2&&!settled?"processing":""}`}><img src="./assets/platforms/deepseek.png" alt="DeepSeek"/><strong>DeepSeek</strong><span>Modelo de código aberto</span><small>{step>=2?(settled?"Resposta recebida":"Processando…"):"Aguardando trecho"}</small></div>
      {step>=2&&<m.div key={`packet-${step}`} className="early-packet" initial={{x:633,opacity:0}} animate={{x:[633,674,704],opacity:[0,1,0]}} transition={{duration:reducedMotion?0:1.6}}/>}
      <m.div className={`early-output ${step>=3?"incomplete":""}`} initial={false} animate={{opacity:step>=1?1:0,y:0}} transition={{duration:.4}}><div className="early-output-heading">{step<2||!settled?"Saída da extração":step===2?"✓ Saída aceita":"! Extração incompleta"}</div>{step<2||!settled?<div className="early-waiting">Aguardando resposta<div/><div/><div/></div>:<dl><dt>Micotoxina</dt><dd>{step===2?"AFB1":"AFB1"}</dd><dt>Positivas</dt><dd>{step===2?"4":"6"}</dd><dt className={step>=3?"missing-label":""}>Amostras</dt><dd className={step>=3?"missing":""}>{step===2?"20":"Não informado"}</dd></dl>}</m.div>
      {step===4&&<svg className="early-retry" viewBox="0 0 480 50" aria-label="Nova tentativa retorna à etapa de extração"><m.path d="M460 1v19q0 9-9 9H40q-9 0-9-9V1" fill="none" stroke="#e86f2d" strokeWidth="2.5" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration}}/><path d="m25 9 6-8 6 8" fill="none" stroke="#e86f2d" strokeWidth="2.5"/><text x="240" y="47" textAnchor="middle" fontSize="14" fill="#9a4318">Retry: reenviar a solicitação e gerar a saída novamente</text></svg>}
      {step>=3&&settled&&<svg className="early-problem-link" viewBox="0 0 1192 485" aria-label="17 amostras no trecho de coleta não chegaram ao campo Amostras"><m.path d="M175 383V409Q175 420 186 420H1080Q1091 420 1091 409V303" fill="none" stroke="#ed6b23" strokeWidth="3" strokeDasharray="7 5" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:reducedMotion?0:1}}/><circle cx="175" cy="383" r="5" fill="#ed6b23"/><path d="m1085 311 6-8 6 8" fill="none" stroke="#ed6b23" strokeWidth="3"/><rect x="380" y="402" width="370" height="30" rx="15" fill="#fff0df"/><text x="565" y="423" textAnchor="middle" fontSize="17" fontWeight="700" fill="#a94413">Disponível no artigo, ausente na saída</text></svg>}
      <div className="early-pipeline">{["Leitura do PDF","Seleção de trechos","Extração","Deduplicação","Síntese"].map((name,i)=><div key={name} className={`early-process ${i===(step===0?0:step===1?1:2)?"active":""}`}><small>0{i+1}</small><b>{name}</b>{i<4&&<span className="early-process-arrow">›</span>}</div>)}</div>
    </div>
    {step>=3&&settled?<m.div className="early-note" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}><b>O total de 17 amostras ficou em outro trecho.</b><span>{step===4?"Repetir a chamada não reúne os trechos separados.":"O trecho enviado não contém o contexto necessário para completar o registro."}</span></m.div>:<div className="early-footnote">{step>=2?"Cada chamada recebe um trecho e suas instruções. A conversa anterior não é mantida.":step===1?"Só os trechos selecionados seguem para a extração.":"PDF recebido pelo programa."}</div>}
  </Slide>;
}
export function EarlyPDF(p:SlideProps){return <EarlyAttempts {...p} step={0}/>;}
export function EarlySplit(p:SlideProps){return <EarlyAttempts {...p} step={1}/>;}
export function EarlySelect(p:SlideProps){return <EarlyAttempts {...p} step={2}/>;}
export function EarlyPrepared(p:SlideProps){return <EarlyAttempts {...p} step={3}/>;}
export function EarlySuccess(p:SlideProps){return <EarlyAttempts {...p} step={4}/>;}
export function EarlyContext(p:SlideProps){return <EarlyAttempts {...p} step={5}/>;}
export function EarlyFailure(p:SlideProps){return <EarlyAttempts {...p} step={6}/>;}
export function EarlyRetry(p:SlideProps){return <EarlyAttempts {...p} step={7}/>;}
export function EarlyDedup(p:SlideProps){return <EarlyAttempts {...p} step={8}/>;}
export function EarlyMerge(p:SlideProps){return <EarlyAttempts {...p} step={9}/>;}
export function EarlySynthesis(p:SlideProps){return <EarlyAttempts {...p} step={10}/>;}
export function EarlyWrap(p:SlideProps){return <EarlyAttempts {...p} step={11}/>;}
