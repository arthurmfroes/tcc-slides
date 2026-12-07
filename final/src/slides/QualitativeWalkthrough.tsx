import { m } from "motion/react";
import { Header, Slide } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
import "./qualitative-walkthrough.css";

const cases = [
 {title:"Namíbia · cereais armazenados em domicílios",context:"100 amostras · milheto, milho e sorgo",source:"Angula et al. (2024), Tabela 2",steps:[
 ["Por cereal e no conjunto","A coluna “Todas” reúne os três cereais."],
 ["A coluna conjunta ficou de fora","+32 registros do sistema, sobre as mesmas amostras."],
 ["Além da soma da família","B1, B2 e G1 separados: +9 registros. Outros compostos: +27."]]},
 {title:"Ribeirão Preto · alimentos consumidos por crianças",context:"14 categorias de alimentos · 6 micotoxinas ou famílias",source:"Ali et al. (2024), Tabela 2",steps:[
 ["Um resultado por alimento","Recorte da positividade em três alimentos."],
 ["Alimentos fora da planilha","Mandioca, soja e outras 7 categorias recuperadas."],
 ["Novos alimentos no banco","9 categorias × 6 micotoxinas ou famílias = 54 registros."]]},
 {title:"Tunísia · micotoxinas em cafés comerciais",context:"100 amostras · 5 tipos de café",source:"Oueslati et al. (2022), Tabela 2 e material processado",steps:[
 ["Cinco grupos e um total","Cada grupo tem resultados para 11 micotoxinas."],
 ["A planilha preservou o conjunto das amostras","O sistema também extraiu os cinco tipos: 5 × 11 micotoxinas = 55 dos 62 registros sem par."],
 ["Conflito não sinalizado","8 de 14 não correspondem a 28,6%. O auditor confirmou o registro."]]},
 {title:"China · trigo de quatro províncias",context:"338 amostras · resultados conjuntos e por província",source:"Zhao et al. (2021), tabelas 1 e 2",steps:[
 ["O total e as regiões","12 micotoxinas em cada grupo."],
 ["Só o total na planilha","4 províncias × 12 micotoxinas = 48 registros adicionais."],
 ["Detalhamento regional","O sistema preserva os resultados por província."]]},
 {title:"China · trigo das safras de 2021 e 2022",context:"304 amostras · tabela, nota e texto",source:"Luan et al. (2025), Tabela 1, nota e resultados",steps:[
 ["Há resultados fora da tabela","A nota também informa o que não foi detectado."],
 ["O sistema leu nota e texto","+28 registros de não detecção e +3 regionais."],
 ["Duplicação não eliminada","Mesmo após a auditoria."]]}
];
function CellTable({heads,rows,marks=[]}:{heads:string[];rows:string[][];marks?:string[]}){
 return <table className="q-table"><thead><tr>{heads.map((h,i)=><th key={i}>{h}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i} className={marks[i]||""}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table>;
}
function Source({item,step}:{item:number;step:number}){
 if(item===0)return <><h3>Tabela 2 · positividade (%)</h3><div className={step>0?"q-namibia-columns q-namibia-step-"+step:""}><CellTable heads={["Micotoxina","Todas (100)","Milheto (81)","Milho (3)","Sorgo (16)"]} rows={[["AFB1","42","32","0","100"],["AFB2","12","5","0","50"],["AFG1","3","1","0","13"],["Total de aflatoxinas","42","32","0","100"]]}/></div><p className="q-footnote">Total de aflatoxinas = B1 + B2 + G1.<br/>“Todas” reúne os três cereais.</p></>;
 if(item===1)return <><h3>Tabela 2 · positividade (%)</h3><CellTable heads={["Alimento (N)","AFs","ZEN","DON"]} rows={[["Arroz (58)","5","67","17"],["Mandioca (1)","0","100","100"],["Soja (1)","0","0","100"]]} marks={step>0?["q-manual","q-extra","q-extra"]:[]}/><p className="q-footnote">Recorte de 3 categorias e 3 colunas.<br/>A tabela completa contém 14 categorias e 6 micotoxinas ou famílias.</p></>;
 if(item===2&&step<2)return <><h3>Tabela 2 · estrutura dos grupos</h3><CellTable heads={["Grupo","Organização dos resultados"]} rows={[["Arábica","Por micotoxina"],["Mistura arábica/robusta","Por micotoxina"],["Turco","Por micotoxina"],["Com cevada","Por micotoxina"],["Instantâneo","Por micotoxina"],["Total · 100 amostras","Conjunto do estudo"]]} marks={step===1?["q-extra","q-extra","q-extra","q-extra","q-extra","q-manual"]:[]}/></>;
 if(item===2)return <><h3>Material processado · café turco · STG</h3><CellTable heads={["Campo","Valor"]} rows={[["Amostras","14"],["Positivas","8"],["Positividade publicada","28,6%"]]} marks={["","","q-error"]}/><div className="q-calculation">8 ÷ 14 × 100 = <b>57,1%</b></div><p className="q-footnote">STG: esterigmatocistina.<br/>O exame não determinou qual valor da fonte corrigir.</p></>;
 if(item===3)return <><h3>Registros por grupo</h3><CellTable heads={["Fonte","Grupo","Nº de registros"]} rows={[["Tabela 1","Conjunto","12"],["Tabela 2","Hebei","12"],["Tabela 2","Hubei","12"],["Tabela 2","Anhui","12"],["Tabela 2","Jiangsu","12"]]} marks={step>0?["q-manual","q-extra","q-extra","q-extra","q-extra"]:[]}/><p className="q-footnote">4 províncias × 12 micotoxinas = 48 registros adicionais.</p></>;
 if(step===2)return <><h3>Duas passagens do mesmo estudo</h3><div className="q-excerpt q-error"><small>NOTA DA TABELA · não detectados</small><b>Fusarenon X</b></div><div className="q-excerpt q-error"><small>TEXTO · não detectado</small><b>4-AcNIV</b><span>4-Acetylnivalenol</span></div><div className="q-calculation">Mesmo composto + mesmas amostras</div></>;
 return <><h3>Tabela 1 · positividade (%)</h3><CellTable heads={["Produto","Micotoxina","Positividade"]} rows={[["Trigo","Aflatoxina B1","0,99%"],["Trigo","Deoxinivalenol","94,4%"]]} marks={step===1?["q-manual","q-manual"]:[]}/><div className={"q-excerpt "+(step===1?"q-extra":"")}><small>NOTA · COMPOSTOS NÃO DETECTADOS</small><p>Aflatoxina B2, aflatoxina G1, aflatoxina G2, […] não foram detectadas nas amostras.</p></div><p className="q-footnote">Recorte traduzido. A nota lista 24 compostos.</p></>;
}
function CoffeeContext(){
 return <div className="q-coffee-context">
 <div className="q-step">2 / 2 · Contexto dos grupos</div>
 <div className="q-context-card q-context-sheet"><h3>Planilha do LAMIC</h3>
 <div className="q-mini-sheet"><span>Produto</span><span>Apresentação</span><b>Café</b><b>…</b></div>
 <div className="q-missing-field">Variedade / composição <b>sem campo próprio</b></div></div>
 <div className="q-context-card q-context-app"><h3>No sistema</h3>
 <svg viewBox="0 0 380 185" role="img" aria-label="Conjunto de 100 amostras ligado aos cinco grupos de café">
 <rect x="75" y="0" width="230" height="38" rx="6" fill="#bdd9f5" stroke="#3575ad"/>
 <text x="190" y="25" textAnchor="middle" fill="#153f70" fontSize="17" fontWeight="600">Café · 100 amostras</text>
 <path d="M190 38V53H35V158M35 70h20m-20 44h20m-20 44h20M190 53h25v61m0-44h20m-20 44h20" fill="none" stroke="#23804a" strokeWidth="2"/>
 {[[55,53,"Arábica"],[55,97,"Turco"],[55,141,"Instantâneo"],[235,53,"Mistura"],[235,97,"Com cevada"]].map(([x,y,label])=><g key={label}><rect x={Number(x)} y={Number(y)} width="135" height="34" rx="5" fill="#b8edc9" stroke="#23804a" strokeDasharray="4 3"/><text x={Number(x)+67.5} y={Number(y)+23} textAnchor="middle" fontSize="16" fill="#104c2c">{label}</text></g>)}
 </svg></div></div>;
}
function RegionalContext(){
 return <div className="q-coffee-context">
 <div className="q-step">3 / 3 · Detalhamento regional</div>
 <div className="q-context-card"><h3>Planilha do LAMIC</h3>
 <div className="q-mini-sheet"><span>País</span><span>Produto</span><b>China</b><b>Trigo</b></div>
 <div className="q-missing-field">Província <b>sem campo próprio</b></div></div>
 <div className="q-context-card q-context-app"><h3>No sistema</h3>
 <svg viewBox="0 0 380 160" role="img" aria-label="Trigo da China, conjunto de 338 amostras, separado em Hebei, Hubei, Anhui e Jiangsu">
 <rect x="55" y="0" width="270" height="38" rx="6" fill="#bdd9f5" stroke="#3575ad"/>
 <text x="190" y="25" textAnchor="middle" fill="#153f70" fontSize="17" fontWeight="600">China · trigo · 338 amostras</text>
 <path d="M190 38V50H20v73m0-51h20m-20 51h20M190 50h20v73m0-51h20m-20 51h20" fill="none" stroke="#23804a" strokeWidth="2"/>
 {[[40,55,"Hebei"],[40,106,"Hubei"],[230,55,"Anhui"],[230,106,"Jiangsu"]].map(([x,y,label])=><g key={label}><rect x={Number(x)} y={Number(y)} width="135" height="34" rx="5" fill="#b8edc9" stroke="#23804a" strokeDasharray="4 3"/><text x={Number(x)+67.5} y={Number(y)+23} textAnchor="middle" fontSize="17" fill="#104c2c">{label}</text></g>)}
 </svg></div></div>;
}
export function QualitativeWalkthrough({item,step,reducedMotion=false}:{item:number;step:number;reducedMotion?:boolean}){
 const data=cases[item];
 const notes=[
 ["A tabela organiza diferentes formas de apresentar o mesmo estudo.","Azul: por cereal, na planilha. Verde: coluna conjunta, extraída a mais.","68 de 78 sem par explicados. Inclusão depende do detalhe desejado."],
 ["Cada número pertence a um alimento e a uma micotoxina.","Azul: categoria presente na planilha. Verde: categorias recuperadas pelo sistema.","19 dos 54 registros incluem detecções positivas."],
 ["Os grupos são partes das 100 amostras, não novas coletas.","5 tipos × 11 micotoxinas = 55 registros adicionais","A fonte é rastreável, mas a inconsistência permaneceu."],
 ["O mesmo artigo oferece uma visão geral e uma visão regional.","Azul: resultado catalogado. Verde: detalhamento regional extraído a mais.","Preservar a relação com o total evita contar as amostras novamente."],
 ["Não detecção também é um resultado do estudo.","Azul: linhas catalogadas. Verde: resultados na nota, também extraídos.","Duas evidências deveriam sustentar um único registro."]
 ][item][step];
 return <Slide><Header title={data.title} section="Análise qualitativa" number={52}/>
 <p className="q-context">{data.context}</p>
 <div className="q-layout"><div className="q-paper"><div className="q-paper-label">{item===3?"COMPARAÇÃO · CONTAGEM DOS REGISTROS":"ARTIGO · RECORTE ADAPTADO"}</div><Source item={item} step={step}/></div>
 <m.div key={step} className="q-explanation" initial={{opacity:reducedMotion?1:0,y:reducedMotion?0:10}} animate={{opacity:1,y:0}} transition={{duration:.5}}>
 {item===2&&step===1?<CoffeeContext/>:item===3&&step===2?<RegionalContext/>:<><div className="q-step">{step+1} / {item===2?2:3} · {["No artigo","Na extração","O que isso significa"][step]}</div>
 <h2>{data.steps[step][0]}</h2><p>{data.steps[step][1]}</p>
 {step>0&&!(step===2&&(item===2||item===4))&&<div className="q-legend"><span>■ Presente na planilha</span><span>■ Extraído a mais</span></div>}
 </>}
 </m.div></div>
 {((step===2&&item!==4)||(item===2&&step===1))&&<div className="q-conclusion">{notes}</div>}<div className="q-source">{data.source}</div>
 </Slide>;
}
export const qualitativeSequence=Array.from({length:15},(_,index)=>({item:Math.floor(index/3),step:index%3})).filter(({item,step})=>!(item===2&&step===2));
export const qualitativeSteps=qualitativeSequence.map(({item,step})=>{
 const View=(props:SlideProps)=><QualitativeWalkthrough item={item} step={step} reducedMotion={props.reducedMotion}/>;
 return {title:cases[item].steps[step][0],component:View};
});
