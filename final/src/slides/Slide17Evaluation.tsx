import { Header, Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
export function Slide17Evaluation(_:SlideProps){
 const items=[
 {value:"19",label:"artigos já catalogados",detail:"Sistema e planilha do LAMIC"},
 {value:"226",label:"pares associados manualmente",detail:"Registros da mesma ocorrência"},
 {value:"10",label:"campos comparados por par",detail:"Identificação, contexto e medidas"},
 ];
 return <Slide><Header title="Como comparamos com a catalogação do LAMIC?" section="Avaliação · comparação quantitativa" number={48}/>
 {items.map((item,i)=><div key={item.value} style={{position:"absolute",left:70+i*410,top:235,width:330,color:"#153557"}}>
 <strong style={{fontSize:86,color:"#174a8b",lineHeight:1.15}}>{item.value}</strong>
 <div style={{height:3,background:i===1?"#f47721":"#c9d7e7",margin:"22px 0"}}/>
 <div style={{fontSize:27,fontWeight:700,lineHeight:1.3}}>{item.label}</div>
 <p style={{fontSize:19,lineHeight:1.5,color:"#526d88",marginTop:18}}>{item.detail}</p>
 </div>)}
 <Text style={{left:70,top:604,width:1130,fontSize:22,color:"#526d88"}}>Diferenças nos campos não impediam o pareamento.</Text>
 </Slide>;
}
