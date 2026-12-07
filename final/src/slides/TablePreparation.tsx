import { m } from "motion/react";
import { Header, Slide } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
import "./table-preparation.css";

function Original(){return <svg viewBox="0 55 815 465" role="img" aria-label="Recorte original de AFB1: alimentos felinos e caninos, amostras e concentrações"><image href="./assets/zhou-original-tcc.png" width="753" height="2664" transform="translate(2664 0) rotate(90)"/><rect x="440" y="60" width="373" height="132" fill="#f5771810" stroke="#ed6b23" strokeWidth="3"/></svg>}
export function TablePreparation({step,reducedMotion}:{step:number;reducedMotion:boolean}){
 const duration=reducedMotion?0:.8;
 return <Slide><Header title="Mas a conversão das tabelas podia perder sua estrutura" section="Solução final · preparação dos documentos" number={28}/>
 <div className="table-prep-steps">{["Tabela original","Conversão pelo Docling","Reconstrução pela IA"].map((label,i)=><span key={label} className={step===i?"active":""}>{String(i+1).padStart(2,"0")} <b>{label}</b></span>)}</div>
 <m.div className="table-prep-original" initial={false} animate={{x:step?0:285,width:step?490:580}} transition={{duration}}>
 <div className="table-prep-label">NO ARTIGO <span>Zhou et al. (2024) · Tabela 6</span></div><Original/>
 </m.div>
 {step>0&&<m.div key={step} className="table-prep-result" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{duration}}>
 <div className="table-prep-label">{step===1?"CONVERSÃO INICIAL":"GRADE RECONSTRUÍDA"}</div>
 {step===1?<><div className="table-prep-broken"><svg viewBox="0 382 927 180" role="img" aria-label="Conversão pelo Docling: linhas de AFB1 e cabeçalhos deslocados"><image href="./assets/tabela-zhou-docling.png" width="927" height="584"/><rect x="10" y="455" width="902" height="105" fill="#f5771810" stroke="#ed6b23" strokeWidth="3"/></svg></div><div className="table-prep-problem"><strong>Cabeçalhos deslocados</strong><span>As medidas aparecem no fim da grade.</span></div></>:<><svg className="table-prep-restored" viewBox="0 0 509 457" role="img" aria-label="AFB1 reconstruída pela IA, com cabeçalhos de alimentos felinos e caninos e medidas nas linhas"><image href="./assets/zhou-reconstruida-tcc.png" width="1600" height="457"/><rect x="292" y="1" width="215" height="125" fill="#17846b12" stroke="#17846b" strokeWidth="3"/></svg><div className="table-prep-success">✓ Cabeçalhos e valores novamente associados</div></>}
 </m.div>}
 <div className="table-prep-source">Recortes da tabela original e das saídas de processamento apresentados no TCC.</div>
 </Slide>;
}
export function TablesOriginal(p:SlideProps){return <TablePreparation step={0} reducedMotion={p.reducedMotion}/>;}
export function TablesDocling(p:SlideProps){return <TablePreparation step={1} reducedMotion={p.reducedMotion}/>;}
export function TablesVision(p:SlideProps){return <TablePreparation step={2} reducedMotion={p.reducedMotion}/>;}
