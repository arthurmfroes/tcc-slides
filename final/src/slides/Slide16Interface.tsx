import { Header, Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
export function Slide16Interface(_:SlideProps){
 return <Slide><Header title="Como conferir um valor extraído?" section="Solução final · interface" number={47}/>
 <div style={{position:"absolute",left:65,top:155,width:825,height:470,overflow:"hidden",border:"1px solid #bfd0e4",borderRadius:10,boxShadow:"0 10px 30px #15355715"}}>
 <img src="./assets/interface-resultado.png" alt="Tela real de resultados com campos numéricos clicáveis" style={{width:825,display:"block"}}/>
 </div>
 <div style={{position:"absolute",left:930,top:290,width:280,color:"#153557",fontSize:25,lineHeight:1.55}}>
 Ao clicar em um valor, a interface mostra sua localização no artigo e o histórico das operações.
 </div>
 <Text style={{left:65,top:642,fontSize:13,color:"#526d88"}}>Tela de resultados do sistema · valores vinculados às evidências</Text>
 </Slide>;
}
