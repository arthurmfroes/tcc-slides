import { Header, Slide } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";

export function DocumentPreparationOverview(_:SlideProps) {
 return <Slide><Header title="A preparação do documento foi mantida" section="Solução final · preparação dos documentos" number={29}/>
 <div style={{position:"absolute",left:75,top:220,width:245}}>
 <svg viewBox="0 0 220 280" role="img" aria-label="Artigo científico em PDF" style={{width:220,height:280}}>
 <path d="M20 5h135l45 45v220H20Z" fill="white" stroke="#adc4dd" strokeWidth="2"/><path d="M155 5v45h45" fill="#e7effa" stroke="#adc4dd" strokeWidth="2"/>
 <rect x="35" y="25" width="58" height="25" rx="4" fill="#fff0e3"/><text x="64" y="43" textAnchor="middle" fontSize="15" fontWeight="700" fill="#b54e18">PDF</text>
 <path d="M37 78h145M37 89h110" stroke="#174a8b" strokeWidth="5"/><path d="M37 112h65m-65 11h65m-65 11h65m-65 11h65m-65 11h65m18-44h62m-62 11h62m-62 11h62m-62 11h62m-62 11h62" stroke="#bdcde0" strokeWidth="3"/>
 <rect x="37" y="180" width="145" height="58" fill="#f2f6fb" stroke="#adc4dd"/><path d="M37 198h145m-145 20h145m-95-38v58m45-58v58" stroke="#adc4dd"/>
 </svg><div style={{fontSize:21,fontWeight:700,color:"#102c4c",textAlign:"center",width:220,marginTop:15}}>Artigo original</div></div>
 <div style={{position:"absolute",left:329,top:335,fontSize:40,color:"#7899bf"}}>→</div>
 <div style={{position:"absolute",left:398,top:275,width:300,padding:"30px 22px",border:"1px solid #adc4dd",borderRadius:12,background:"#eaf1fa",textAlign:"center"}}>
 <div style={{fontSize:34,fontWeight:700,color:"#174a8b"}}>Docling</div><div style={{fontSize:20,lineHeight:1.5,color:"#405973",marginTop:18}}>Reconhece textos, tabelas<br/>e posições nas páginas.</div></div>
 <div style={{position:"absolute",left:726,top:335,fontSize:40,color:"#7899bf"}}>→</div>
 <div style={{position:"absolute",left:800,top:215,width:390}}>
 <div style={{fontSize:19,fontWeight:700,color:"#102c4c",marginBottom:22}}>O programa atribui os IDs</div>
 {[["text-001","Parágrafo","#174a8b"],["table-002","Tabela","#bd571f"]].map(([id,label,color])=><div key={id} style={{border:"1.5px solid "+color,borderRadius:7,background:"white",padding:"18px 20px",marginBottom:18}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><code style={{fontSize:17,color,fontWeight:700}}>{id}</code><span style={{fontSize:17,color:"#405973"}}>{label}</span></div>
 {id.startsWith("text")?<svg viewBox="0 0 340 45" style={{width:"100%",height:45,marginTop:12}} aria-hidden="true"><path d="M0 8h335M0 22h335M0 36h250" stroke="#bdcde0" strokeWidth="4"/></svg>:<svg viewBox="0 0 340 60" style={{width:"100%",height:60,marginTop:12}} aria-hidden="true"><rect x="1" y="1" width="338" height="58" fill="#f2f6fb" stroke="#adc4dd"/><path d="M1 20h338M1 40h338M113 1v58M226 1v58" stroke="#adc4dd"/></svg>}
 </div>)}
 </div>
 <div style={{position:"absolute",left:80,right:80,top:600,textAlign:"center",fontSize:22,color:"#405973"}}>Cada parte continua ligada à sua localização no PDF.</div>
 </Slide>;
}
