import { Header, Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
const cases = [["Cereais · Namíbia",78],["Alimentos · Ribeirão Preto",64],["Café · Tunísia",62],["Trigo · quatro províncias",49],["Trigo · 2021–2022",31]] as const;
export function Slide20Interpretation(_: SlideProps) {
  return <Slide><Header title="Por que havia registros sem par?" section="Análise qualitativa" number={32}/>
    <Text style={{left:64,top:145,width:1100,fontSize:24,color:"var(--muted)"}}>Cinco artigos selecionados · 284 dos 447 registros sem par · 63,5%</Text>
    <div style={{position:"absolute",left:64,top:230,width:660}}>{cases.map(([label,n])=><div key={label} style={{display:"flex",alignItems:"center",gap:14,height:60}}><span style={{width:290,fontSize:20}}>{label}</span><div style={{width:n/78*260,height:30,background:"var(--blue)"}}/><strong style={{fontSize:23}}>{n}</strong></div>)}</div>
    <div style={{position:"absolute",left:810,top:250,width:380,fontSize:28,lineHeight:1.5,color:"var(--navy)"}}>Dados ausentes da planilha<br/><br/>Grupos mais detalhados<br/><br/>Erros do sistema</div>
    <Text style={{left:64,top:600,width:1100,fontSize:23,color:"var(--orange)",fontWeight:700}}>Cada diferença foi investigada junto às fontes.</Text>
  </Slide>;
}
