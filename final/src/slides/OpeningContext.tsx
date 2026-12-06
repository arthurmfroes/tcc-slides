import { Header, Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";

const stages = [
  { label: "Ração contaminada", caption: "Micotoxinas são substâncias tóxicas produzidas por certos fungos." },
  { label: "Exposição animal", caption: "O consumo de ração contaminada pode afetar a saúde dos animais." },
  { label: "Análise das amostras", caption: "As análises identificam as micotoxinas e medem suas concentrações." },
  { label: "Resultados publicados", caption: "Os artigos descrevem o que foi encontrado, em quais amostras e em que concentrações." },
];

function Context({ step }: { step: number }) {
  return <Slide>
    <Header title="Das micotoxinas aos dados de ocorrência" section="Contexto" number={step + 2} />
    {stages.slice(0,step+1).map(({label},i)=><div key={label} style={{position:"absolute",left:64+i*288,top:225,width:280,height:360}}>
      {i===0 ? <img src="./assets/contexto-racao.png" alt="Saco inteiro de ração e ampliação ilustrativa de fungos e micotoxinas" style={{width:"100%",height:"100%",objectFit:"contain"}}/> :
        <svg role="img" aria-label={label} viewBox={`${[0,495,1095,1680][i]} 0 ${[0,590,560,492][i]} 724`} width="100%" height="100%">
          <title>{label}</title>
          <image href="./assets/contexto-micotoxinas.png" width="2172" height="724"/>
        </svg>}
    </div>)}
    {stages.slice(0,step+1).map(({label},i)=><div key={label} style={{position:"absolute",left:64+i*288,top:170,width:288,textAlign:"center",fontSize:23,fontWeight:700,color:i===step?"var(--orange)":"var(--navy)"}}>
      {label}
      {i<step && <span aria-hidden="true" style={{position:"absolute",right:-12,color:"var(--muted)",fontWeight:400}}>→</span>}
    </div>)}
    <Text style={{left:80,top:620,width:1120,fontSize:22,textAlign:"center",color:"var(--navy)"}}>{stages[step].caption}</Text>
  </Slide>;
}

export function OpeningFeed(_: SlideProps) { return <Context step={0}/>; }
export function OpeningAnimal(_: SlideProps) { return <Context step={1}/>; }
export function OpeningAnalysis(_: SlideProps) { return <Context step={2}/>; }
export function OpeningPublication(_: SlideProps) { return <Context step={3}/>; }
