import type { ReactNode } from "react";
import { m } from "motion/react";
import { Header, Slide } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
import "./final-evaluation.css";
function Frame({title,section="Análise qualitativa",children,source}:{title:string;section?:string;children:ReactNode;source?:string}){
 return <Slide><Header title={title} section={section} number={51}/>{children}{source&&<div className="eval-source">{source}</div>}</Slide>;
}
function Bar({width,color="#174a8b",delay=0,reduced=false}:{width:number;color?:string;delay?:number;reduced?:boolean}){
 return <m.div className="eval-bar" style={{background:color}} initial={{width:reduced?width:0}} animate={{width}} transition={{duration:1.35,delay,ease:[.22,1,.36,1]}}/>;
}
function Finding({children}:{children:ReactNode}){return <div className="eval-finding">{children}</div>;}
export function CasesOverview({reducedMotion}:SlideProps){
 const rows=[["Cereais · Namíbia",78],["Alimentos · Ribeirão Preto",64],["Café · Tunísia",62],["Trigo · quatro províncias",49],["Trigo · 2021–2022",31]] as const;
 return <Frame title="Por que 447 registros ficaram sem par?" source="Seleção dos cinco artigos com mais registros sem par">
 <div style={{position:"absolute",left:70,top:145,fontSize:22,color:"#153557",fontWeight:600}}>Registros do sistema sem correspondência na planilha do LAMIC</div>
 <div className="eval-bars">{rows.map(([label,n],i)=><div className="eval-row" key={label}><span>{label}</span><Bar width={n/78*330} delay={i*.08} reduced={reducedMotion}/><b>{n}</b></div>)}</div>
 <div className="eval-side"><strong>284 de 447</strong><p>registros sem par estão<br/>nestes cinco artigos</p><b>63,5% do total</b><p>Casos selecionados para investigar as diferenças.</p></div>
 <Finding>Sem par não significa, por si só, extração incorreta.</Finding></Frame>;
}
export function CaseNamibia(_:SlideProps){
 const rows=[
 {before:"Resultados por cereal",after:"Também o resultado conjunto",detail:"Milheto + milho + sorgo",n:32},
 {before:"Soma das aflatoxinas",after:"Também cada aflatoxina",detail:"AFB1 · AFB2 · AFG1, em cada cereal",n:9},
 {before:"Outros 9 compostos sem registro",after:"Resultados dos 9 compostos",detail:"9 compostos × 3 cereais",n:27}
 ];
 return <Frame title="Mais resultados do mesmo artigo" source="Angula et al. (2024) · cereais armazenados na Namíbia">
 <div className="namibia-comparison">
 <div className="namibia-head"><span>Na planilha do LAMIC</span><span>O sistema extraiu a mais</span><span>Registros adicionais</span></div>
 {rows.map(r=><div className="namibia-row" key={r.n}><div>{r.before}</div><div><b>{r.after}</b><small>{r.detail}</small></div><strong>+{r.n}</strong></div>)}
 <div className="namibia-summary"><b>68 dos 78 registros sem par explicados</b><span>10 não foram classificados nesta análise.</span></div>
 </div>
 <Finding>Estão no artigo. Incluí-los no banco depende do nível de detalhe desejado.</Finding></Frame>;
}
export function CaseRibeirao(_:SlideProps){
 return <Frame title="Havia alimentos publicados ausentes da planilha" source="Ali et al. (2024) · exposição alimentar de crianças em Ribeirão Preto">
 <div className="food-grid">{["Mandioca","Castanhas","Frutas secas","Lácteos","Açúcar","Biscoitos","Aveia","Soja","Batata"].map(x=><div key={x}><svg viewBox="0 0 40 40"><path d="M7 12h26v22H7zM13 6v12m7-12v12m7-12v12"/></svg><span>{x}</span></div>)}</div>
 <div className="eval-side"><strong>9 × 6</strong><p>categorias × micotoxinas</p><b>54 de 64</b><p>registros sem par explicados</p></div>
 <Finding>São resultados de alimentos distintos, não apenas outra divisão das mesmas amostras.</Finding></Frame>;
}
export function CaseCoffee(_:SlideProps){
 return <Frame title="A auditoria corrigiu contexto, mas deixou um conflito" source="Oueslati et al. (2022) · café comercializado na Tunísia">
 <div className="eval-two"><div className="case-panel good"><small>CORRIGIDO · CAFÉ ARÁBICA</small><h2>Preparo da amostra</h2><div className="big-symbol">≠</div><h2>Apresentação comercial</h2><p>Moer no laboratório não comprova que o café era vendido moído.</p></div>
 <div className="case-panel warning"><small>NÃO SINALIZADO · CAFÉ TURCO</small><h2>8 positivas / 14 amostras</h2><strong className="big-number">57,1%</strong><p>Registro confirmado com <b>28,6%</b>.</p><p>Sem base para escolher qual valor substituir, faltou apontar a incompatibilidade.</p></div></div>
 <Finding>A conferência precisa avaliar o significado da fonte, além da transcrição.</Finding></Frame>;
}
export function CaseProvinces({reducedMotion}:SlideProps){
 const rows=[["Hebei",566.4,"566,4"],["Hubei",6087.5,"6.087,5"],["Conjunto",2628.5,"2.628,5"]] as const;
 return <Frame title="O total esconde diferenças entre as províncias" source="Zhao et al. (2021), tabelas 1 e 2 · DON em trigo · médias em µg/kg">
 <div className="region-bars">{rows.map(([label,n,value],i)=><div key={label}><span>{label}</span><Bar width={n/6087.5*690} color={i===2?"#f47721":"#174a8b"} delay={i*.12} reduced={reducedMotion}/><b>{value}</b></div>)}</div>
 <div className="region-note"><strong>48 dos 49</strong> registros sem par eram resultados por província.</div>
 <Finding>Mais detalhe sobre as mesmas 338 amostras. Os grupos precisam permanecer ligados ao total.</Finding></Frame>;
}
export function CaseLuan(_:SlideProps){
 return <Frame title="Notas e texto também continham resultados" source="Luan et al. (2025) · 304 amostras de trigo · 31 registros sem par">
 <div className="eval-two"><div className="case-panel"><small>RECUPERADO FORA DAS LINHAS DA TABELA</small><strong className="big-number">28 + 3</strong><p>Registros de não detecção<br/>e resultados por província.</p><div className="eval-total">T-2 · Shanxi<br/><b>6 ÷ 17 × 100 = 35,29%</b></div></div>
 <div className="case-panel warning"><small>DUPLICAÇÃO QUE PERMANECEU</small><h2>Fusarenon-X</h2><div className="big-symbol">=</div><h2>4-Acetylnivalenol</h2><p>Mesmo composto, mesmo grupo.<br/>Duas menções viraram dois registros.</p></div></div>
 <Finding>Encontrar a fonte não basta: também é preciso reconhecer nomes equivalentes.</Finding></Frame>;
}
export function UserStudy(_:SlideProps){
 return <Frame title="Seis pesquisadores usaram o sistema" section="Avaliação com pesquisadores">
 <div className="study-overview">
 <section className="study-participants"><h2>Participantes</h2><div className="study-profiles">{[["Graduação",1],["Pós-graduação",4],["Professor",1]].map(([label,n])=><div key={label}><div className="study-person"><svg viewBox="0 0 50 65"><circle cx="25" cy="15" r="11"/><path d="M7 61V44a18 18 0 0 1 36 0v17"/></svg>{Number(n)>1&&<b>×{n}</b>}</div><span>{label}</span></div>)}</div></section>
 <section className="study-material"><h2>Dois artigos</h2><div className="study-paper-row"><svg viewBox="0 0 40 48" aria-hidden="true"><path d="M6 2h20l9 9v34H6zM26 2v10h9M12 21h17M12 28h17M12 35h11"/></svg><div><b>Milho sérvio</b><span>Safras de 2021–2023</span></div></div><div className="study-paper-row"><svg viewBox="0 0 40 48" aria-hidden="true"><path d="M6 2h20l9 9v34H6zM26 2v10h9M12 21h17M12 28h17M12 35h11"/></svg><div><b>Rações para aves</b><span>Rações e ingredientes</span></div></div><p>Fora do conjunto usado no desenvolvimento</p></section>
 <section className="study-procedure"><h2>Atividade realizada</h2><div className="study-steps">{[["01","Processar os artigos"],["02","Conferir fontes e registros"],["03","Responder ao questionário"]].map(([n,label])=><div key={n}><span>{n}</span><b>{label}</b></div>)}</div></section>
 </div></Frame>;
}
const perceptions=[["Iniciar processamento",5,1,0],["Compreender resultados",1,5,0],["Acompanhar a IA",5,1,0],["Localizar a origem",2,4,0],["Correção percebida",4,2,0],["Decidir o que aproveitar",1,5,0],["Revisar na interface",1,5,0],["Utilidade",1,4,1],["Usar novamente",1,5,0]] as const;
export function UserPerceptions({reducedMotion}:SlideProps){
 return <Frame title="A experiência de conferência foi bem avaliada" section="Avaliação com pesquisadores" source="Seis respostas por afirmação · contagem de participantes · nenhuma discordância">
 <div className="response-key"><b>● = 1 resposta</b><span>6 respostas por pergunta</span></div>
 <div className="response-grid">{perceptions.map(([label,a,b,c],i)=><div className="response-row" key={label}><span>{label}</span><div>{[...Array(a).fill("agree"),...Array(b).fill("strong"),...Array(c).fill("neutral")].map((kind,j)=><m.i key={j} className={"response-dot "+kind} aria-label={kind==="agree"?"Concordo":kind==="strong"?"Concordo totalmente":"Neutro"} initial={{opacity:reducedMotion?1:0,scale:reducedMotion?1:.7}} animate={{opacity:1,scale:1}} transition={{duration:.45,delay:reducedMotion?0:i*.045+j*.055}}/>)}</div></div>)}</div>
 <div className="response-legend"><span><i className="response-dot agree"/>Concordo</span><span><i className="response-dot strong"/>Concordo totalmente</span><span><i className="response-dot neutral"/>Neutro</span></div>
 </Frame>;
}
function ResponseRing({segments,reduced=false}:{segments:{label:string;n:number;color:string}[];reduced?:boolean}){
 const circumference=2*Math.PI*78;
 let offset=0;
 return <div className="response-ring"><svg viewBox="0 0 210 210" role="img" aria-label={segments.map(x=>x.label+": "+x.n).join("; ")}>
 <circle cx="105" cy="105" r="78" fill="none" stroke="#e6edf5" strokeWidth="28"/>
 {segments.map((segment,i)=>{const start=offset;offset+=segment.n/6*circumference;return <m.circle key={segment.label} cx="105" cy="105" r="78" fill="none" stroke={segment.color} strokeWidth="28" transform="rotate(-90 105 105)" strokeDashoffset={-start} initial={{strokeDasharray:reduced?[(segment.n/6*circumference),circumference].join(" "):"0 "+circumference}} animate={{strokeDasharray:[segment.n/6*circumference,circumference].join(" ")}} transition={{duration:reduced?0:segment.n/6*1.7,delay:reduced?0:start/circumference*1.7,ease:"easeInOut"}}/>;})}
 <text x="105" y="104" textAnchor="middle" fontSize="40" fontWeight="700" fill="#153557">6</text><text x="105" y="130" textAnchor="middle" fontSize="15" fill="#526d88">participantes</text></svg>
 <div className="ring-legend">{segments.map(x=><div key={x.label}><i style={{background:x.color}}/><span>{x.label}</span><b>{x.n}</b></div>)}</div></div>;
}
export function UserDifficulties({reducedMotion}:SlideProps){
 return <Frame title="Cinco concluíram a catalogação" section="Avaliação com pesquisadores" source="Conclusão declarada · dificuldades permitem múltiplas escolhas">
 <div className="end-panels">
 <section><h2>Conclusão da atividade</h2><ResponseRing reduced={reducedMotion} segments={[{label:"Sem ajuda",n:4,color:"#174a8b"},{label:"Com ajuda",n:1,color:"#81b6dc"},{label:"Parcialmente",n:1,color:"#e9ba77"}]}/></section>
 <section><h2>Dificuldades relatadas</h2><div className="end-difficulties">{["Iniciar processamento","Acompanhar a IA","Localizar a origem","Conferir valores"].map(label=><div key={label}><span>{label}</span><b>1</b></div>)}</div><div className="panel-note"><b>3 de 6</b> não relataram dificuldade</div></section>
 </div></Frame>;
}
export function UserRework({reducedMotion}:SlideProps){
 return <Frame title="Como os participantes avaliaram os registros" section="Avaliação com pesquisadores" source="Faixas estimadas pelos participantes · não equivalem a uma taxa global de erro">
 <div className="end-panels">
 <section><h2>Exigiriam refazer a extração</h2><p className="panel-subtitle">Proporção estimada de registros</p><ResponseRing reduced={reducedMotion} segments={[{label:"0%",n:2,color:"#174a8b"},{label:"Mais de 0% até 25%",n:3,color:"#81b6dc"},{label:"Não conseguiu estimar",n:1,color:"#c9cdd3"}]}/></section>
 <section><h2>Aproveitáveis</h2><p className="panel-subtitle">Proporção estimada de registros</p><ResponseRing reduced={reducedMotion} segments={[{label:"0%",n:1,color:"#174a8b"},{label:"Mais de 0% até 25%",n:4,color:"#81b6dc"},{label:"Mais de 75% até 100%",n:1,color:"#e9ba77"}]}/></section>
 </div></Frame>;
}
export function EvaluationLimits(_:SlideProps){
 return <Frame title="Até onde os resultados permitem concluir" section="Limitações">
 <div className="limits-matrix"><div className="limits-matrix-head"><span>Base da avaliação</span><span>Limite da interpretação</span></div>{[
 ["Planilha manual","Também contém omissões e erros.","Concordância ≠ acurácia"],
 ["Cinco casos selecionados","Investigação parcial pelo autor.","Não representam todos os erros"],
 ["Seis pesquisadores do LAMIC","Experiência de uso no mesmo laboratório.","Percepções de um grupo restrito"]
 ].map(([title,body,result],i)=><div className="limit-line" key={title}><div><span className="limit-index">0{i+1}</span><div><h2>{title}</h2><p>{body}</p></div></div><strong>{result}</strong></div>)}</div>
 </Frame>;
}
export function FinalContribution(_:SlideProps){
 return <Frame title="O que foi alcançado com este trabalho" section="Conclusões">
 <div className="contribution-cards">{[
 ["Extrair","Ocorrências padronizadas","table"],
 ["Rastrear","Fonte e transformações por campo","trace"],
 ["Conferir","Decisão final do pesquisador","check"]
 ].map(([title,body,icon])=><div key={title}><svg viewBox="0 0 100 80" aria-hidden="true">{icon==="table"?<><rect x="14" y="12" width="72" height="55" rx="4"/><path d="M14 30h72M14 48h72M38 30v37M63 30v37"/></>:icon==="trace"?<><rect x="7" y="24" width="30" height="30" rx="4"/><rect x="66" y="8" width="26" height="26" rx="4"/><rect x="66" y="47" width="26" height="26" rx="4"/><path d="M37 39h12V21h17M49 39v21h17"/></>:<><circle cx="44" cy="33" r="24"/><path d="m60 51 23 22M31 33l9 9 18-20"/></>}</svg><h2><span className="contribution-achieved" aria-label="Alcançado"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12 4 4 8-9"/></svg></span>{title}</h2><p>{body}</p></div>)}</div>
 </Frame>;
}
export function FutureDirections(_:SlideProps){
 return <Frame title="Duas direções para continuar" section="Trabalhos futuros">
 <div className="end-panels future-panels"><section><svg viewBox="0 0 250 140"><path d="M25 10v105h205" fill="none" stroke="#8ca3bb" strokeWidth="3"/><path d="m30 96 55-30 50 13 70-58" fill="none" stroke="#174a8b" strokeWidth="5"/><circle cx="135" cy="79" r="20" fill="#ffeddc" stroke="#f47721" strokeWidth="3"/><path d="m151 95 30 28" stroke="#f47721" strokeWidth="5"/></svg><h2>Gráficos e figuras</h2><p>Extrair valores e citar os elementos visuais que os sustentam.</p></section>
 <section><svg viewBox="0 0 250 140"><rect x="85" y="42" width="80" height="55" rx="8" fill="#174a8b"/><path d="M85 69H30m135 0h55M125 42V12m0 85v30" stroke="#8ca3bb" strokeWidth="3"/>{[[10,50],[200,50],[105,0],[105,110]].map(([x,y])=><rect key={x+":"+y} x={x} y={y} width="40" height="28" rx="5" fill="#e8f0fa" stroke="#174a8b"/>)}</svg><h2>Outros domínios</h2><p>Reutilizar a base com campos, vocabulários e regras próprios.</p></section></div>
 </Frame>;
}
