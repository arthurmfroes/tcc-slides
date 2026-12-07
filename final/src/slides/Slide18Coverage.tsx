import { m } from "motion/react";
import { Header, Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
export function Slide18Coverage({reducedMotion}:SlideProps){
 const scale=900/673;
 return <Slide><Header title="Quanto da catalogação o sistema recuperou?" number={49} section="Avaliação · comparação quantitativa"/>
 <Text style={{left:72,top:160,fontSize:66,fontWeight:700,color:"#23715f"}}>97,0%</Text>
 <Text style={{left:340,top:180,width:770,fontSize:26,lineHeight:1.4}}>dos registros da planilha tiveram<br/>uma ocorrência correspondente no sistema</Text>
 <svg viewBox="0 0 1150 270" style={{position:"absolute",left:70,top:310,width:1150,height:270}} role="img" aria-label="Planilha: 226 pareados e 7 sem par. Sistema: 226 pareados e 447 sem par. Barras na mesma escala.">
 {[{name:"LAMIC",total:233,rest:7,y:35},{name:"Sistema",total:673,rest:447,y:150}].map((r,i)=><g key={r.name}>
 <text x="0" y={r.y+30} fontSize="23" fill="#153557" fontWeight="700">{r.name}</text>
 <rect x="170" y={r.y} width={r.total*scale} height="48" rx="5" fill="#edf2f8"/>
 <m.rect x="170" y={r.y} height="48" fill="#23715f" initial={{width:reducedMotion?226*scale:0}} animate={{width:226*scale}} transition={{duration:1.2,delay:i*.15,ease:[.22,1,.36,1]}}/>
 <m.rect x={170+226*scale} y={r.y} height="48" fill="#f3ad77" initial={{width:reducedMotion?r.rest*scale:0}} animate={{width:r.rest*scale}} transition={{duration:1.4,delay:.35+i*.15,ease:[.22,1,.36,1]}}/>
 <text x={170+113*scale} y={r.y+32} textAnchor="middle" fill="white" fontSize="23" fontWeight="700">226</text>
 <text x={180+r.total*scale} y={r.y+32} fill="#153557" fontSize="23" fontWeight="700">{r.total}</text>
 <text x={i===0?170+226*scale:170+(226+447/2)*scale} y={r.y+76} textAnchor={i===0?"start":"middle"} fill="#a94b16" fontSize="20">{r.rest} sem par</text>
 </g>)}
 </svg>
 <div style={{position:"absolute",left:242,top:595,display:"flex",gap:35,fontSize:18,color:"#526d88"}}><span style={{color:"#23715f"}}>■ Com par</span><span style={{color:"#a94b16"}}>■ Sem par</span><span>Barras na mesma escala</span></div>
 <Text style={{left:72,top:644,fontSize:18,color:"#526d88"}}>Correspondência entre ocorrências; a igualdade dos valores é examinada a seguir.</Text>
 </Slide>;
}
