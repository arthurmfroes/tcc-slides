import { Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";

export function FinalSolutionIntro(_: SlideProps) {
  return <Slide>
    <div className="top-rule" />
    <Text style={{left:104,top:249,width:1080,fontSize:17,color:"var(--orange)",fontWeight:700,letterSpacing:2}}>O SISTEMA</Text>
    <Text as="h1" style={{left:104,top:291,width:1080,fontSize:52,fontWeight:700,color:"var(--navy)"}}>Solução final</Text>
    <Text style={{left:106,top:377,width:1080,fontSize:22,color:"#304862"}}>Extração de dados com fontes e transformações rastreáveis</Text>
  </Slide>;
}
