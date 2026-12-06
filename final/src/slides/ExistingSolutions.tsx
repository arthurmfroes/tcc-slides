import { Header, Slide } from "../components/SlidePrimitives";
import "./existing-solutions.css";

function SourceGap() {
  return <svg viewBox="0 0 440 170" role="img" aria-label="Um valor com citação e um documento sem o trecho de origem localizado">
    <rect x="24" y="46" width="153" height="77" rx="7" fill="white" stroke="#a9bdd3" strokeWidth="2" />
    <text x="44" y="78" fontSize="23" fontWeight="700" fill="#174a8b">Valor</text>
    <path d="M44 100h66" stroke="#b9cadd" strokeWidth="4" strokeLinecap="round" />
    <rect x="122" y="62" width="35" height="28" rx="4" fill="#e8eff8" /><text x="129" y="82" fontSize="16" fill="#174a8b">[1]</text>
    <rect x="246" y="12" width="125" height="146" rx="6" fill="white" stroke="#a9bdd3" strokeWidth="2" />
    <rect x="260" y="24" width="37" height="18" rx="3" fill="#e8eff8" /><text x="266" y="37" fontSize="12" fontWeight="700" fill="#174a8b">PDF</text>
    <path d="M260 57h95M260 70h83M260 83h95M260 96h76M260 109h94M260 122h90M260 135h66" stroke="#bccbdb" strokeWidth="3" />
    <circle cx="364" cy="105" r="30" fill="#fff5ec" stroke="#e86f2d" strokeWidth="4" /><text x="364" y="116" textAnchor="middle" fontSize="35" fontWeight="700" fill="#b64e17">?</text><path d="m386 127 22 24" stroke="#e86f2d" strokeWidth="5" strokeLinecap="round" />
  </svg>;
}
function TransformationGap() {
  return <svg viewBox="0 0 440 170" role="img" aria-label="Valores de origem e resultado final, com uma lacuna no cálculo e no histórico">
    <rect x="19" y="41" width="88" height="88" rx="7" fill="white" stroke="#a9bdd3" strokeWidth="2" />
    <text x="63" y="77" textAnchor="middle" fontSize="26" fill="#174a8b" fontWeight="700">6</text><path d="M35 85h56" stroke="#d4dfea" strokeWidth="1.5" /><text x="63" y="115" textAnchor="middle" fontSize="26" fill="#174a8b" fontWeight="700">17</text>
    <path d="M120 85h35M257 85h25" stroke="#a9bdd3" strokeWidth="2" strokeDasharray="4 5" />
    <rect x="166" y="36" width="80" height="98" rx="7" fill="#fff5ec" stroke="#e86f2d" strokeWidth="2" strokeDasharray="6 5" />
    <text x="206" y="103" textAnchor="middle" fontSize="51" fontWeight="700" fill="#b64e17">?</text>
    <rect x="294" y="53" width="127" height="65" rx="7" fill="#174a8b" /><text x="357" y="95" textAnchor="middle" fontSize="28" fontWeight="700" fill="white">35,29%</text>
    <circle cx="402" cy="128" r="20" fill="white" stroke="#a9bdd3" strokeWidth="2" /><path d="M402 116v13l8 4" fill="none" stroke="#e86f2d" strokeWidth="3" strokeLinecap="round" />
  </svg>;
}
export function ExistingSolutions() {
  return <Slide className="solutions-slide">
    <Header title="Por que as soluções testadas não atendem à catalogação?" section="Soluções existentes" number={13} />
    <div className="chat-solutions-group">
      <h2>Extração via chat</h2>
      <div className="chat-demo" role="img" aria-label="Mensagem enviada ao chat com artigo em PDF e instruções para extrair campos, padronizar unidades e citar fontes; resposta em tabela">
        <div className="chat-user-row"><div className="chat-user-message"><span className="chat-speaker">Pesquisador</span>
          <div className="chat-attachment"><svg viewBox="0 0 32 38" aria-hidden="true"><path d="M4 2h16l8 8v26H4Z" fill="white" stroke="#9aafc8" strokeWidth="1.5"/><path d="M20 2v9h8" fill="#e8eff8" stroke="#9aafc8"/><path d="M9 17h14M9 22h14M9 27h10" stroke="#a9bdd3" strokeWidth="2"/></svg><span><strong>artigo.pdf</strong><small>PDF anexado</small></span></div>
          <p>Extraia os campos da catalogação.<br/>Padronize as unidades e cite as fontes.</p>
        </div><div className="chat-avatar chat-lamic-avatar"><img src="./assets/platforms/lamic.png" alt="LAMIC"/></div></div>
        <div className="chat-answer">
          <div className="chat-avatar chat-robot-avatar" aria-label="Chatbot"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 7v5M8 22H4m28 0h4"/><circle cx="20" cy="5" r="2"/><rect x="8" y="12" width="24" height="22" rx="6"/><circle cx="15" cy="21" r="2"/><circle cx="25" cy="21" r="2"/><path d="M15 28h10"/></svg></div>
          <div className="chat-bot-message"><span className="chat-speaker">Assistente IA</span><strong>Dados extraídos</strong><table><thead><tr><th>Micotoxina</th><th>N</th><th>Positividade</th></tr></thead><tbody><tr><td>T-2</td><td>17</td><td>35,29%</td></tr></tbody></table></div>
        </div>
      </div>
      <div className="chat-platforms">
        <div className="chat-platform"><img src="./assets/platforms/scispace.png" alt="Ícone do SciSpace"/><strong>SciSpace</strong></div>
        <div className="chat-platform"><img src="./assets/platforms/notebooklm.png" alt="Ícone do NotebookLM"/><strong>NotebookLM</strong></div>
        <div className="chat-platform"><img src="./assets/platforms/elicit.png" alt="Ícone do Elicit"/><div><strong>Elicit</strong><span>Research Agent</span></div></div>
      </div>
    </div>
    <div className="chat-gaps">
      <article><SourceGap/><h2>Onde está a evidência?</h2></article>
      <article><TransformationGap/><h2>Como chegou a esse valor?</h2></article>
      <article className="chat-rules-gap">
        <div className="prompt-preparation" role="img" aria-label="Pesquisador do LAMIC preparando manualmente um prompt, com regras sobre campos, unidades e exceções">
          <div className="prompt-editor"><div className="prompt-editor-heading"><span>PROMPT</span><img src="./assets/platforms/lamic.png" alt="LAMIC"/></div><div className="prompt-editor-lines"><span>Extraia as micotoxinas seguindo o padrão…<i/></span></div></div>
        </div>
        <h2>Regras dependentes da interpretação da IA</h2>
      </article>
    </div>
  </Slide>;
}
