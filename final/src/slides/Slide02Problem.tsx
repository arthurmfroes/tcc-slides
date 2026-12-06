import { Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";

export function Slide02Problem(_: SlideProps) {
  return <Slide className="cataloguing-intro">
    <div className="top-rule" />
    <Text style={{left:104,top:249,width:1080,fontSize:17,color:"var(--orange)",fontWeight:700,letterSpacing:2}}>CONTEXTO</Text>
    <Text as="h1" style={{left:104,top:291,width:1080,fontSize:52,fontWeight:700,color:"var(--navy)"}}>A catalogação no LAMIC</Text>
    <Text style={{left:106,top:377,width:1080,fontSize:22,color:"#304862"}}>Laboratório de Análises Micotoxicológicas · UFSM</Text>
    <Text style={{left:106,top:554,width:1080,fontSize:20,color:"#304862"}}>Catalogação manual · ≈ 5 colaboradores · 8 meses</Text>
  </Slide>;
}
