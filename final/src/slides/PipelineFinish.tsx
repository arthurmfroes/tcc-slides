import { useEffect, useState } from "react";
import { m } from "motion/react";
import { Header, Slide } from "../components/SlidePrimitives";

export function PipelineFinish({synthesis,merge=false,reducedMotion}:{synthesis:boolean;merge?:boolean;reducedMotion:boolean}) {
 const [merged,setMerged]=useState(synthesis||merge);
 const [cleared,setCleared]=useState(synthesis||reducedMotion);
 useEffect(()=>{
  if(synthesis||merge){setMerged(true);setCleared(true);return;}
  if(reducedMotion){setMerged(false);setCleared(true);return;}
  setMerged(false);setCleared(false);
  const a=setTimeout(()=>setCleared(true),1250);
  return()=>clearTimeout(a);
 },[synthesis,merge,reducedMotion]);
 const duration=reducedMotion?0:.9;
 return <Slide><Header title="Primeiras tentativas: um pipeline de extração" section="Evolução do desenvolvimento" number={16}/>
 <div className="early-window reading-window">
 <div className="early-titlebar"><span className="early-app-icon">▦</span><strong>Extração de micotoxinas</strong><span className="early-file">artigo.pdf</span><span className="early-window-buttons">−　□　×</span></div>
 <div className="early-toolbar">{synthesis?"Montando os registros de saída":merged?"Ocorrências reunidas":"Comparando os dados extraídos"}<span className="early-call">{synthesis?"Síntese":"Deduplicação"}</span></div>
 {cleared&&<>
 
 <m.div className="finish-grid-head" initial={{opacity:0}} animate={{opacity:synthesis?1:0}} transition={{duration,delay:synthesis?.2:0}}><span>Micotoxina</span><span>Produto</span><span>Amostras</span><span>Média (µg/kg)</span></m.div>
 {[0,1,2].map(i=>{
  const duplicate=i===1;
  const maize=i===2;
  const joined=merged&&!duplicate;
  return <m.div key={i} className={`finish-data-record ${synthesis?"as-row":""} ${!maize?"peanut":""}`}
   initial={{x:1400+i*100,y:185,opacity:1,width:330,height:210}}
   animate={{x:synthesis?115:merged?(maize?650:175):65+i*365,y:synthesis?(maize?320:255):merged?210:185,width:synthesis?960:330,height:synthesis?65:210,backgroundColor:synthesis?["#ffffff00","#ffffff00","#ffffff"]:"#ffffff",borderColor:synthesis?["#adc4dd00","#adc4dd00","#adc4dd"]:"#adc4dd",opacity:duplicate&&merged?0:1,scale:duplicate&&merged?.92:1}}
   transition={{duration:reducedMotion?0:synthesis?1.5:1.1,delay:cleared&&!merged?.18*i:0,ease:[.4,0,.2,1]}}>
   <m.small className="finish-data-source" animate={{opacity:synthesis?0:1}} transition={{duration:.3}}>{maize?"table-004":joined?"text-001 + table-004":duplicate?"table-004":"text-001"}</m.small>
   {["AFB1",maize?"Milho":"Amendoim",!maize&&!duplicate?"17":"—",maize?"2,40":duplicate||merged?"3,80":"—"].map((value,field)=><m.div key={field} className="finish-moving-field" initial={false} animate={{x:synthesis?20+field*230:22+(field%2)*145,y:synthesis?21:field<2?55:105,fontSize:synthesis?20:23}} transition={{duration:reducedMotion?0:1.5,delay:synthesis?field*.09:0,ease:[.4,0,.2,1]}} style={{fontWeight:field<2?700:400}}>{value}{field>=2&&<m.small animate={{opacity:synthesis?0:1}} transition={{duration:.25}}>{field===2?"amostras":"µg/kg · média"}</m.small>}</m.div>)}
   <m.div className="finish-joined" style={{position:"absolute",left:22,right:22,top:169,margin:0}} initial={{opacity:0}} animate={{opacity:joined&&!synthesis&&!maize?1:0}} transition={{delay:synthesis?0:duration,duration:.3}}>✓ Dados da mesma ocorrência reunidos</m.div>
  </m.div>;
 })}
 </>}
 <div className="early-pipeline">{["Leitura do PDF","Seleção de trechos","Extração","Deduplicação","Síntese"].map((name,i)=><div key={name} className={`early-process ${i===(synthesis?4:3)?"active":""}`}><small>0{i+1}</small><b>{name}</b>{i<4&&<span className="early-process-arrow">›</span>}</div>)}</div>
 </div>

 </Slide>;
}
