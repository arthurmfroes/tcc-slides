import { Header, Rule, Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";

const sourceStyle = { left: 64, top: 637, width: 1120, fontSize: 14, color: "var(--muted)" };

export { ExistingSolutions as DefenseRelated } from "./ExistingSolutions";

export function DefenseMethod(_: SlideProps) {
  const rows = [
    ["Demanda", "Planilha, vocabulários e colaboração com o LAMIC"],
    ["Desenvolvimento", "Protótipo inicial → seis versões iterativas"],
    ["Refinamento", "Dificuldades observadas nas extrações"],
    ["Avaliação final", "Comparação, investigação dos casos e teste de uso"],
  ];
  return <Slide><Header title="Condução do trabalho" section="Metodologia" number={11}/>
    {rows.map(([label,value],i)=><div key={label} style={{position:"absolute",left:80,top:170+i*105,width:1120,display:"flex",gap:35,borderBottom:"1px solid var(--line)",paddingBottom:25}}>
      <strong style={{fontSize:25,width:230,color:"var(--blue)"}}>{label}</strong><span style={{fontSize:25,flex:1}}>{value}</span>
    </div>)}
    <Text style={sourceStyle}>Desenvolvimento iterativo e prototipação: Sommerville (2016). Procedimentos descritos no capítulo 3.</Text>
  </Slide>;
}

export function DefenseRegional(_: SlideProps) {
  const rows = [["Hebei",566.4,"566,4"],["Hubei",6087.5,"6.087,5"],["Conjunto",2628.5,"2.628,5"]] as const;
  return <Slide><Header title="O resultado conjunto esconde diferenças regionais" section="Análise qualitativa" number={33}/>
    <Text style={{left:64,top:135,width:1100,fontSize:23,color:"var(--muted)"}}>DON em trigo · 338 amostras · Média em µg/kg</Text>
    <div style={{position:"absolute",left:80,top:235,width:1100}}>
      {rows.map(([label,value,display],i)=><div key={label} style={{display:"flex",alignItems:"center",gap:22,marginBottom:35}}>
        <strong style={{width:155,fontSize:25}}>{label}</strong>
        <div style={{height:44,width:value/6087.5*700,background:i===2?"var(--orange)":"var(--blue)"}}/>
        <span style={{fontSize:25}}>{display}</span>
      </div>)}
    </div>
    <Text style={{left:80,top:490,width:1100,fontSize:27,fontWeight:700}}>A planilha preservou o conjunto; o sistema também recuperou as províncias.</Text>
    <Text style={{left:80,top:575,width:1100,fontSize:23,color:"var(--muted)"}}>Mais detalhe, mesmas amostras. É preciso manter a relação com o total.</Text>
    <Text style={sourceStyle}>Zhao et al. (2021), tabelas 1 e 2. Exemplo do capítulo 4, análise qualitativa.</Text>
  </Slide>;
}

export function DefenseErrors(_: SlideProps) {
  return <Slide><Header title="O que a auditoria corrigiu e o que permaneceu" section="Análise qualitativa" number={34}/>
    <Rule left={64} top={165} width={535} height={4} color="var(--green)"/>
    <Text as="h2" style={{left:64,top:190,width:535,fontSize:27,fontWeight:700,color:"var(--green)"}}>Correção de contexto</Text>
    <Text style={{left:64,top:265,width:500,fontSize:30,lineHeight:1.5}}>Moagem no laboratório<br/>≠<br/>Apresentação comercial</Text>
    <Text style={{left:64,top:440,width:500,fontSize:24,lineHeight:1.4}}>No café arábica, o auditor retirou a classificação “moído”.</Text>
    <Rule left={670} top={165} width={540} height={4} color="var(--orange)"/>
    <Text as="h2" style={{left:670,top:190,width:540,fontSize:27,fontWeight:700,color:"var(--orange)"}}>Conflito não sinalizado</Text>
    <Text style={{left:670,top:270,width:540,fontSize:42,fontWeight:700}}>8 / 14 = 57,1%</Text>
    <Text style={{left:670,top:350,width:520,fontSize:27}}>Registro confirmado com 28,6%</Text>
    <Text style={{left:670,top:440,width:520,fontSize:24,lineHeight:1.4}}>Não havia base para escolher qual valor corrigir. Faltou sinalizar a incompatibilidade.</Text>
    <Text style={sourceStyle}>Oueslati et al. (2022). O conflito já constava no material processado recebido pelo sistema.</Text>
  </Slide>;
}

export function DefenseUsers(_: SlideProps) {
  return <Slide><Header title="Teste com pesquisadores do LAMIC" section="Avaliação de uso" number={35}/>
    <Text style={{left:64,top:155,width:230,fontSize:92,fontWeight:700,color:"var(--blue)"}}>6</Text>
    <Text style={{left:64,top:278,width:360,fontSize:25,lineHeight:1.5}}>1 graduando<br/>4 pós-graduandos<br/>1 professor/coordenador</Text>
    <Text style={{left:500,top:165,width:690,fontSize:28,fontWeight:700}}>Dois artigos fora do desenvolvimento</Text>
    <Text style={{left:500,top:220,width:690,fontSize:23,lineHeight:1.6}}>Milho sérvio, safras de 2021–2023<br/>Rações e ingredientes para aves</Text>
    <Text style={{left:500,top:325,width:680,fontSize:26,color:"var(--blue)"}}>Processar → conferir → responder</Text>
    <Rule left={64} top={445} width={1150}/>
    {[['4','concluíram sem ajuda'],['1','concluiu com ajuda'],['1','concluiu parcialmente']].map(([n,label],i)=><div key={label} style={{position:"absolute",left:70+i*395,top:475,width:370}}><strong style={{fontSize:58,color:i===2?"var(--orange)":"var(--green)"}}>{n}</strong><div style={{fontSize:23,marginTop:8}}>{label}</div></div>)}
    <Text style={sourceStyle}>Conclusão declarada pelos participantes. Questionário aplicado após o uso dos dois artigos.</Text>
  </Slide>;
}

const perceptions = [
  ["Iniciar o processamento",5,1,0], ["Compreender os resultados",1,5,0],
  ["Acompanhar a IA",5,1,0], ["Localizar a origem",2,4,0],
  ["Correção percebida dos registros",4,2,0], ["Decidir o que aproveitar",1,5,0],
  ["Revisar na interface",1,5,0], ["Utilidade na catalogação",1,4,1],
  ["Usar novamente",1,5,0],
] as const;
export function DefensePerceptions(_: SlideProps) {
  return <Slide><Header title="Percepções após o uso" section="Seis respostas por afirmação" number={36}/>
    <div style={{position:"absolute",left:64,top:150,width:1150}}>
      {perceptions.map(([label,agree,strong,neutral])=><div key={label} style={{height:45,display:"flex",alignItems:"center",gap:20}}>
        <span style={{width:410,fontSize:21,textAlign:"right"}}>{label}</span>
        <div style={{display:"flex",height:31,width:630}}>
          {[[agree,"#73a5ce"],[strong,"#174a8b"],[neutral,"#e5c68a"]].map(([n,color],i)=>Number(n)>0?<div key={i} style={{width:`${Number(n)/6*100}%`,background:String(color),color:i===1?"white":"#071b3a",fontSize:21,textAlign:"center"}}>{n}</div>:null)}
        </div>
      </div>)}
    </div>
    <div style={{position:"absolute",left:390,top:590,display:"flex",gap:30,fontSize:18}}>{[["#73a5ce","Concordo"],["#174a8b","Concordo totalmente"],["#e5c68a","Neutro"]].map(([color,label])=><span key={label} style={{display:"flex",gap:9,alignItems:"center"}}><i style={{width:18,height:18,background:color}}/>{label}</span>)}</div>
    <Text style={sourceStyle}>Contagens de participantes, não de registros. Nenhuma discordância em Q1–Q9.</Text>
  </Slide>;
}

export function DefenseLimits(_: SlideProps) {
  return <Slide><Header title="Alcance da avaliação" section="Interpretação dos resultados" number={37}/>
    {[
      ["Planilha de referência", "Correspondência não mede, sozinha, a correção da extração."],
      ["Casos selecionados", "Cinco artigos investigados pelo autor; sem censo independente de cobertura."],
      ["Teste de uso", "Seis participantes do mesmo laboratório; percepções agregadas."],
    ].map(([title,body],i)=><div key={title} style={{position:"absolute",left:80,top:170+i*125,width:1110,borderLeft:"4px solid var(--orange)",paddingLeft:25}}><strong style={{fontSize:27,color:"var(--navy)"}}>{title}</strong><div style={{fontSize:24,marginTop:15}}>{body}</div></div>)}
    <Text style={{left:105,top:580,width:1070,fontSize:23,color:"var(--muted)"}}>Boa experiência de revisão coexistiu com necessidade de ajustes nos registros.</Text>
  </Slide>;
}

export function DefenseFuture(_: SlideProps) {
  return <Slide><Header title="Trabalhos futuros" section="Continuidade" number={39}/>
    <Rule left={64} top={180} width={520} height={4} color="var(--orange)"/>
    <Text as="h2" style={{left:64,top:215,width:520,fontSize:32,fontWeight:700}}>Evidências visuais</Text>
    <Text style={{left:64,top:300,width:500,fontSize:27,lineHeight:1.6}}>Gráficos e figuras complexas<br/>Valores, escalas e legendas<br/>Citação do elemento visual</Text>
    <Rule left={680} top={180} width={530} height={4} color="var(--blue)"/>
    <Text as="h2" style={{left:680,top:215,width:530,fontSize:32,fontWeight:700}}>Outros domínios científicos</Text>
    <Text style={{left:680,top:300,width:500,fontSize:27,lineHeight:1.6}}>Campos e vocabulários próprios<br/>Regras de extração adaptadas<br/>Base comum de rastreabilidade</Text>
  </Slide>;
}
