import { Header, Slide } from "../components/SlidePrimitives";

export function RelatedSystems() {
  const systems = [
    { name: "SciDaSynth", author: "Wang et al. (2025)", image: "scidasynth-interface.png", alt: "Interface do SciDaSynth com tabela de dados e contexto de origem destacado", feature: "Dados e fontes na mesma interface", detail: "Conferência e edição pelo pesquisador", source: "Figura 2 · DOI: 10.1002/cl2.70073", url: "https://andy-xingbowang.com/papers/scidasynth_campbell.pdf" },
    { name: "Chemistry Data Extractor Toolkit", author: "Javaid et al. (2026) · preprint", image: "chemistry-review.png", alt: "Interface de revisão do toolkit de química, com trechos citados e correções propostas pelo auditor", feature: "Auditor propõe correções com fontes", detail: "Pesquisador aceita, edita ou rejeita", source: "Figura 5 · arXiv:2611.11030", url: "https://arxiv.org/abs/2611.11030" },
  ];
  return <Slide>
    <Header title="Sistemas que integram extração e conferência" section="Trabalhos relacionados" number={14}/>
    <div style={{position:"absolute",left:64,right:64,top:150,display:"grid",gridTemplateColumns:"1fr 1fr",gap:28}}>
      {systems.map(s=><article key={s.name} style={{border:"1px solid #d6e0ec",borderTop:"4px solid #174a8b",borderRadius:8,background:"#f3f6fa",padding:20}}>
        <h2 style={{fontSize:24,lineHeight:1.25,color:"var(--navy)",margin:"0 0 8px",minHeight:40}}>{s.name}</h2>
        <div style={{fontSize:16,color:"#405973",marginBottom:18}}>{s.author}</div>
        <div style={{height:230,background:"white",border:"1px solid #c7d4e3",borderRadius:5,display:"flex",alignItems:"center",overflow:"hidden"}}><img src={`./assets/related/${s.image}`} alt={s.alt} style={{width:"100%",display:"block"}}/></div>
        <h3 style={{fontSize:23,lineHeight:1.3,margin:"23px 0 8px",color:"var(--navy)"}}>{s.feature}</h3>
        <p style={{fontSize:18,color:"#405973",margin:"0 0 18px"}}>{s.detail}</p>
        <a href={s.url} target="_blank" rel="noreferrer" style={{fontSize:13,color:"#405973",textDecoration:"none"}}>{s.source}</a>
      </article>)}
    </div>
  </Slide>;
}
