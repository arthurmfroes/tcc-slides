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
 return <Frame title="Seis pesquisadores usaram o sistema" section="Avaliação com pesquisadores" source="Questionário após processar e conferir os mesmos dois artigos">
 <div className="people">{Array.from({length:6},(_,i)=><div key={i}><svg viewBox="0 0 50 65"><circle cx="25" cy="15" r="11"/><path d="M7 61V44a18 18 0 0 1 36 0v17"/></svg><span>{i===0?"Graduação":i===5?"Professor":"Pós-grad."}</span></div>)}</div>
 <div className="study-papers"><div><b>Milho sérvio</b><span>Safras de 2021–2023</span></div><div><b>Rações para aves</b><span>Rações e ingredientes</span></div></div>
 <div className="study-flow"><span>Processar</span><i>→</i><span>Conferir fontes e registros</span><i>→</i><span>Responder</span></div>
 <Finding>Dois artigos que não participaram do desenvolvimento.</Finding></Frame>;
}
const perceptions=[["Iniciar processamento",5,1,0],["Compreender resultados",1,5,0],["Acompanhar a IA",5,1,0],["Localizar a origem",2,4,0],["Correção percebida",4,2,0],["Decidir o que aproveitar",1,5,0],["Revisar na interface",1,5,0],["Utilidade",1,4,1],["Usar novamente",1,5,0]] as const;
export function UserPerceptions({reducedMotion}:SlideProps){
 return <Frame title="A experiência de conferência foi bem avaliada" section="Avaliação com pesquisadores" source="Seis respostas por afirmação · contagem de participantes · nenhuma discordância">
 <div className="likert-chart">{perceptions.map(([label,a,b,c],i)=><div key={label}><span>{label}</span><m.div className="likert-stack" initial={{clipPath:reducedMotion?"inset(0 0% 0 0)":"inset(0 100% 0 0)"}} animate={{clipPath:"inset(0 0% 0 0)"}} transition={{duration:1.4,delay:i*.06,ease:[.22,1,.36,1]}}>{[[a,"#8bb6d5"],[b,"#174a8b"],[c,"#e9c68b"]].map(([n,color],j)=>Number(n)>0&&<div key={j} style={{width:Number(n)/6*100+"%",background:String(color),color:j===1?"white":"#153557"}}>{n}</div>)}</m.div></div>)}</div>
 <div className="eval-legend"><span style={{color:"#669bbc"}}>■ Concordo</span><span style={{color:"#174a8b"}}>■ Concordo totalmente</span><span style={{color:"#b5893f"}}>■ Neutro</span></div>
 </Frame>;
}
export function UserDifficulties({reducedMotion}:SlideProps){
 return <Frame title="A maioria concluiu; houve dificuldades pontuais" section="Avaliação com pesquisadores" source="Conclusão declarada pelos participantes · dificuldades permitem múltiplas escolhas">
 <div className="eval-two"><div><h2>Conclusão da catalogação</h2>{[["Sem ajuda",4],["Com ajuda",1],["Parcialmente",1]].map(([l,n],i)=><div className="compact-row" key={l}><span>{l}</span><div><Bar width={Number(n)/6*390} color={i===2?"#f47721":"#23715f"} delay={i*.1} reduced={reducedMotion}/><b>{n}</b></div></div>)}</div>
 <div><h2>Dificuldades relatadas</h2><div className="difficulty-list">{["Iniciar processamento","Acompanhar a IA","Localizar a origem","Conferir valores"].map(l=><div key={l}><span>{l}</span><b>1</b></div>)}</div><div className="eval-total"><b>3 participantes</b> não relataram dificuldades</div></div></div>
 <Finding>Boa avaliação de uso não significa ausência de trabalho de conferência.</Finding></Frame>;
}
export function UserRework({reducedMotion}:SlideProps){
 return <Frame title="O aproveitamento ainda exigiu ajustes" section="Avaliação com pesquisadores" source="Faixas estimadas de registros · barras contam participantes, não registros">
 <div className="eval-two">{[
 {title:"Exigiriam refazer a extração",rows:[["0%",2],["Mais de 0% até 25%",3],["Não conseguiu estimar",1]]},
 {title:"Aproveitáveis",rows:[["0%",1],["Mais de 0% até 25%",4],["Mais de 75% até 100%",1]]}
 ].map((group,k)=><div key={group.title}><h2>{group.title}</h2>{group.rows.map(([label,n],i)=><div className="compact-row" key={label}><span>{label}</span><div><Bar width={Number(n)/6*400} color={k?"#174a8b":"#bd6e39"} delay={i*.1} reduced={reducedMotion}/><b>{n}</b></div></div>)}</div>)}</div>
 <Finding>As estimativas individuais não permitem calcular uma taxa global de erro.</Finding></Frame>;
}
export function EvaluationLimits(_:SlideProps){
 return <Frame title="O que esta avaliação permite concluir" section="Limitações">
 <div className="limits-grid">{[
 ["Referência manual","A planilha também contém omissões e erros.","Concordância não é acurácia."],
 ["Casos selecionados","Cinco artigos, com investigação parcial pelo autor.","Não medem a frequência de todos os problemas."],
 ["Grupo de usuários","Seis pessoas do mesmo laboratório.","Percepções não comprovam adoção continuada."]
 ].map(([title,body,result])=><div key={title}><h2>{title}</h2><p>{body}</p><strong>{result}</strong></div>)}</div>
 </Frame>;
}
export function FinalContribution(_:SlideProps){
 return <Frame title="Automatizar a extração e tornar o resultado conferível" section="Conclusões">
 <div className="contribution-flow">{[["01","Extrair","Dados de ocorrência padronizados"],["02","Explicar","Fontes e transformações preservadas"],["03","Conferir","Decisão de catalogação pelo pesquisador"]].map(([n,title,body])=><div key={n}><span>{n}</span><h2>{title}</h2><p>{body}</p></div>)}</div>
 <Finding>A rastreabilidade ajudou a distinguir dados adicionais, diferenças de organização e erros.</Finding>
 </Frame>;
}
export function FutureDirections(_:SlideProps){
 return <Frame title="Duas direções para continuar" section="Trabalhos futuros">
 <div className="eval-two future-panels"><div><svg viewBox="0 0 250 140"><path d="M25 10v105h205" fill="none" stroke="#8ca3bb" strokeWidth="3"/><path d="m30 96 55-30 50 13 70-58" fill="none" stroke="#174a8b" strokeWidth="5"/><circle cx="135" cy="79" r="20" fill="#ffeddc" stroke="#f47721" strokeWidth="3"/><path d="m151 95 30 28" stroke="#f47721" strokeWidth="5"/></svg><h2>Gráficos e figuras</h2><p>Extrair valores e citar os elementos visuais que os sustentam.</p></div>
 <div><svg viewBox="0 0 250 140"><rect x="85" y="42" width="80" height="55" rx="8" fill="#174a8b"/><path d="M85 69H30m135 0h55M125 42V12m0 85v30" stroke="#8ca3bb" strokeWidth="3"/>{[[10,50],[200,50],[105,0],[105,110]].map(([x,y])=><rect key={x+":"+y} x={x} y={y} width="40" height="28" rx="5" fill="#e8f0fa" stroke="#174a8b"/>)}</svg><h2>Outros domínios</h2><p>Reutilizar a base com campos, vocabulários e regras próprios.</p></div></div>
 </Frame>;
}
