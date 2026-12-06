import { Header, Rule, Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
export function Slide21NextSteps(_: SlideProps) {
  return <Slide><Header title="Contribuição do trabalho" number={38} section="Conclusões"/>
    <Text style={{left:90,top:180,width:1100,fontSize:42,lineHeight:1.3,fontWeight:700,color:"var(--navy)"}}>Registros com fontes e transformações<br/>que podem ser conferidas.</Text>
    <Rule left={90} top={330} width={1100} height={4} color="var(--orange)"/>
    <Text style={{left:90,top:385,width:1100,fontSize:30,lineHeight:1.8}}>Origem de cada campo<br/>Cálculos e alterações preservados<br/>Decisão de catalogação apoiada nas evidências</Text>
  </Slide>;
}
