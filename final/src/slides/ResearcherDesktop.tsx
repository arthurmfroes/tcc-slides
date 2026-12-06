import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { m } from "motion/react";
import { Slide } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";
import "./researcher-desktop.css";
import { researcherPlayback } from "../researcherPlayback";

const PAGE_HEIGHT = 793.701;
const PAGE_GAP = 16;
const columnWidths = [100, 105, 110, 120, 130, 170, 110, 110, 120, 120];
const columnLabels = ["País", "Produto", "Micotoxina", "Nº de amostras", "Positividade (%)", "Método analítico", "Apresentação", "Categoria", "Média (µg/kg)", "Máximo (µg/kg)"];
const gridScale = 1246 / (38 + columnWidths.reduce((sum, width) => sum + width, 0));
const cellCenters = columnWidths.map((width, i) => 17 + (38 + columnWidths.slice(0, i).reduce((sum, w) => sum + w, 0) + width / 2) * gridScale);
type Mark = { page: number; x: number; y: number; width: number };
export const researchEvidence: Mark[][] = [[], [
  { page: 2, x: 49, y: 439, width: 24 },
  { page: 2, x: 162, y: 450, width: 24 },
  { page: 2, x: 93, y: 461, width: 59 },
], [{ page: 2, x: 108, y: 566, width: 49 }], [
  { page: 5, x: 357, y: 643, width: 33 },
  { page: 5, x: 392, y: 654, width: 166 },
], [], []];
const cameras = [
  { x: 88, y: -45, scale: 1.55 },
  { x: -74, y: 82 - (PAGE_HEIGHT + PAGE_GAP + 40 + 438) * 3.5, scale: 3.5 },
  { x: -74, y: 80 - (PAGE_HEIGHT + PAGE_GAP + 40 + 564) * 3.5, scale: 3.5 },
  { x: -1010, y: 88 - (4 * (PAGE_HEIGHT + PAGE_GAP) + 40 + 642) * 3.5, scale: 3.5 },
];
type App = "pdf" | "excel" | "calculator";
function Icon({ app }: { app: App }) {
  if (app === "pdf") return <span className="rd-icon rd-pdf-icon"><svg viewBox="0 0 32 32"><path d="M12 4c-2 9 3 19 13 19 5 0 1-6-6-4C9 22 3 30 5 25c3-7 12-17 10-21-1-3-3-2-3 0Z" /></svg></span>;
  return <span className={`rd-icon rd-${app}-icon`}>{app === "excel" ? "X" : <svg viewBox="0 0 30 40" width="21" height="28" aria-hidden="true"><defs><linearGradient id="calc-body" x2="1" y2="1"><stop stopColor="#8c9197"/><stop offset="1" stopColor="#777c84"/></linearGradient><linearGradient id="calc-screen" x2="1" y2="1"><stop stopColor="#8bddf4"/><stop offset="1" stopColor="#5db1dd"/></linearGradient></defs><rect x="0" y="0" width="30" height="40" rx="2" fill="url(#calc-body)"/><rect x="4" y="4" width="22" height="7" rx="1" fill="url(#calc-screen)"/>{[0,1,2].flatMap(row => [0,1,2].filter(col => col!==2 || row===0).map(col => <rect key={`${row}-${col}`} x={4+col*8} y={14+row*8} width="6" height="6" rx="1" fill="#c8cfd7"/>))}<rect x="20" y="22" width="6" height="14" rx="1" fill="#2b4a83"/></svg>}</span>;
}
function WindowButtons() { return <span className="rd-window-buttons">─　□　×</span>; }
export function ResearcherDesktop({ step, reducedMotion, onNext }: { step: number; reducedMotion: boolean; onNext?: () => void }) {
  const camera = cameras[Math.min(step, 3)];
  const lastCamera = useRef(camera);
  const [travel, setTravel] = useState<{ x: number[]; y: number[]; scale: number[] }>({ x: [camera.x], y: [camera.y], scale: [camera.scale] });
  const cameraDuration = step === 1 || step === 3 ? 3.8 : 1.25;
  const markDuration = .35 + researchEvidence[step].length * .6 + Math.max(0, researchEvidence[step].length - 1) * .25;
  const thumbPosition = [0, 53, 59, 164][Math.min(step, 3)];
  const thumbY = 134 + thumbPosition;
  const [scrollDrag, setScrollDrag] = useState({ x: [1138, 1217, 1217], y: [338, thumbY, thumbY] });
  const [phase, setPhase] = useState(0);
  const [typing, setTyping] = useState<{ cells: Record<number, string>; column: number | null; click: boolean; done: boolean }>({ cells: {}, column: null, click: false, done: false });
  const [manualApp, setManualApp] = useState<App | null>(null);
  const [ready, setReady] = useState(step === 0);
  useLayoutEffect(() => {
    const fields: [number, string][] = step === 1 ? [[1, "Trigo"], [0, "China"], [3, "17"]] : step === 2 ? [[5, "UPLC-MS/MS"]] : step === 3 ? [[2, "T-2"]] : step === 5 ? [[4, "35,29"]] : [];
    setTyping({ cells: {}, column: null, click: false, done: false });
    if (phase < 5 || !fields.length) return;
    if (reducedMotion) { setTyping({ cells: Object.fromEntries(fields), column: fields.at(-1)![0], click: false, done: true }); return; }
    const timers: number[] = [];
    const later = (fn: () => void, delay: number) => timers.push(window.setTimeout(fn, delay));
    let time = 0;
    for (const [column, value] of fields) {
      later(() => setTyping(t => ({ ...t, column, click: false })), time);
      later(() => setTyping(t => ({ ...t, click: true })), time + 600);
      later(() => setTyping(t => ({ ...t, click: false })), time + 850);
      for (let i = 1; i <= value.length; i++) {
        later(() => setTyping(t => ({ ...t, cells: { ...t.cells, [column]: value.slice(0, i) } })), time + 850 + i * 130);
      }
      time += 850 + value.length * 130 + 450;
    }
    later(() => setTyping(t => ({ ...t, done: true })), time);
    return () => timers.forEach(window.clearTimeout);
  }, [step, phase, reducedMotion]);
  useLayoutEffect(() => {
    setReady(step === 0 || (step === 4 ? phase >= 7 : typing.done));
  }, [step, phase, typing.done]);
  useEffect(() => {
    if (!researcherPlayback.automatic || !ready || step >= 5 || !onNext || manualApp) return;
    const timer = window.setTimeout(onNext, researcherPlayback.pauseAfterStepMs);
    return () => window.clearTimeout(timer);
  }, [ready, step, onNext, manualApp]);
  useLayoutEffect(() => {
    setPhase(reducedMotion ? (step === 4 ? 7 : 5) : 0);
    setManualApp(null);
    const before = lastCamera.current;
    const beforeIndex = cameras.indexOf(before);
    const previousThumbY = 134 + [0, 53, 59, 164][Math.max(0, beforeIndex)];
    setScrollDrag({ x: [1138, 1217, 1217], y: [338, previousThumbY, thumbY] });
    const samePage = Math.abs(before.y - camera.y) < 1000;
    setTravel(step === 0 ? { x: [camera.x], y: [camera.y], scale: [camera.scale] } : reducedMotion || samePage
      ? { x: [before.x, camera.x], y: [before.y, camera.y], scale: [before.scale, camera.scale] }
      : { x: [before.x, 100, 100, camera.x], y: [before.y, before.y / before.scale * .9, camera.y / camera.scale * .9, camera.y], scale: [before.scale, .9, .9, camera.scale] });
    lastCamera.current = camera;
    // Stop the camera, sweep the marker, pause to read, then switch applications.
    const stop = cameraDuration * 1000 + 350;
    const times = step === 4 ? [2600, 3600, 4700, 5600, 6500, 7400, 8400] : step === 5 ? [900, 1800, 2300, 2700, 3100] : [stop, stop + markDuration * 1000 + 100, stop + markDuration * 1000 + 1300, stop + markDuration * 1000 + 1900, stop + markDuration * 1000 + 2300];
    if (reducedMotion || step === 0) return;
    const timers = times.map((delay, index) => window.setTimeout(() => setPhase(index + 1), delay));
    return () => timers.forEach(window.clearTimeout);
  }, [step, reducedMotion]);
  const automaticApp: App = step === 0 ? "pdf" : step === 4 ? (phase >= 2 ? "calculator" : "excel") : step === 5 ? (phase < 2 ? "calculator" : "excel") : phase >= 4 ? "excel" : "pdf";
  const activeApp = manualApp ?? automaticApp;
  const completed = Math.max(0, Math.min(step - 1, 3));
  const cells = [completed >= 1 ? "China" : "", completed >= 1 ? "Trigo" : "", completed >= 3 ? "T-2" : "", completed >= 1 ? "17" : "", "", completed >= 2 ? "UPLC-MS/MS" : "", "", "", "", ""];
  Object.entries(typing.cells).forEach(([column, value]) => { cells[Number(column)] = value; });
  const activeCell = typing.column ?? (step === 1 ? 1 : step === 2 ? 5 : step === 3 ? 2 : 4);
  const calcPhase = step === 4 ? Math.max(0, phase - 2) : step === 5 ? 5 : 0;
  const expression = ["", "6", "6 ÷ 17", "6 ÷ 17 × 100", "6 ÷ 17 × 100 =", "6 ÷ 17 × 100 ="][calcPhase];
  const calcDisplay = ["0", "6", "17", "100", "35,29411764705882", "35,29411764705882"][calcPhase];
  const marks = researchEvidence[step];
  const markPoints = marks.map(mark => ({
    x: 57 + camera.x + (mark.x + mark.width) * camera.scale,
    y: 96 + camera.y + ((mark.page - 1) * (PAGE_HEIGHT + PAGE_GAP) + (mark.page > 1 ? 40 : 0) + mark.y + 8) * camera.scale,
  }));
  const lastMark = markPoints.at(-1) ?? { x: 810, y: 360 };
  const dragPoints = [{ x: 1217, y: thumbY }, ...marks.flatMap((mark, i) => [
    { x: 57 + camera.x + mark.x * camera.scale, y: markPoints[i].y }, markPoints[i],
  ])];
  const dragTimes = [0, ...marks.flatMap((_, i) => [(.35 + i * .85) / markDuration, (.95 + i * .85) / markDuration])];
  const cursor = step === 4
    ? [{ x: cellCenters[4], y: 264 }, { x: 788, y: 697 }, { x: 788, y: 697 }, { x: 1062, y: 448 }, { x: 1142, y: 371 }, { x: 1142, y: 409 }, { x: 1142, y: 520 }, { x: 1142, y: 520 }][phase]
    : step === 5 ? (phase === 0 ? { x: 1142, y: 520 } : phase === 1 ? { x: 1170, y: 140 } : { x: cellCenters[4], y: 264 })
    : phase === 0 ? (step === 0 ? { x: 1138, y: 338 } : scrollDrag)
    : phase === 1 ? { x: dragPoints.map(p => p.x), y: dragPoints.map(p => p.y) }
    : phase === 2 ? lastMark
    : phase === 3 ? { x: 736, y: 697 }
    : { x: cellCenters[activeCell], y: 264 };
  const presentationNote = step === 2
    ? "Uma linha exige relacionar informações de diferentes partes do artigo."
    : step === 3 ? "As seis positivas pertencem ao grupo de 17 amostras, não ao total de 304."
    : step === 5 ? "A planilha guarda o valor, mas não mostra sua origem nem o cálculo realizado."
    : null;
  const finishedLabels = ["Artigo aberto", "Dados das amostras preenchidos", "Método preenchido", "Micotoxina preenchida", "Positividade calculada", "Preenchimento concluído"];
  const activity = ready ? finishedLabels[step]
    : step === 4 ? (phase < 3 ? "Abrindo a calculadora" : "Calculando a positividade")
    : step === 5 && phase < 2 ? "Fechando a calculadora"
    : phase >= 4 || step === 5 ? `Preenchendo: ${columnLabels[activeCell]}`
    : phase === 3 ? "Abrindo a planilha"
    : phase >= 1 ? "Destacando as informações"
    : "Navegando pelo artigo";
  return <Slide className="researcher-slide">
    <div className="rd-desktop" data-step={step} data-phase={phase} data-app={activeApp}>
      <div className="rd-wallpaper-light" />
      <m.div className="rd-window rd-acrobat" data-window="pdf" animate={{ opacity: activeApp === "pdf" ? 1 : 0, scale: activeApp === "pdf" ? 1 : .94, y: activeApp === "pdf" ? 0 : 25 }} transition={{ duration: reducedMotion ? 0 : .4 }} style={{ pointerEvents: activeApp === "pdf" ? "auto" : "none", zIndex: activeApp === "pdf" ? 3 : 1 }}>
        <div className="rd-titlebar"><Icon app="pdf" /><b>Adobe Acrobat</b><span className="rd-document-tab">Luan et al. 2025.pdf　 ×</span><WindowButtons /></div>
        <div className="rd-pdf-toolbar"><span>☰　 Todas as ferramentas</span><span>Editar　 Converter　 Assinar</span><span className="rd-page-indicator">{step === 0 ? 1 : step >= 3 ? 5 : 2} / 13　 │　 −　 {step === 0 ? "155" : "350"}%　 ＋</span><span className="rd-marker-tool">▰　Destacar</span></div>
        <div className="rd-pdf-body"><aside>▦<br />▱<br />♧</aside><div className="rd-pdf-viewport">
          <m.div className="rd-pages" initial={camera} animate={travel} transition={{ duration: reducedMotion || step === 0 ? 0 : cameraDuration - .25, delay: reducedMotion || step === 0 ? 0 : .25, ease: "easeInOut", times: travel.x.length === 4 ? [0, .28, .62, 1] : travel.x.length === 1 ? [0] : [0, 1] }}>
            {[1, 2, 3, 4, 5].map(page => <div key={page} className="rd-page" style={{ top: (page - 1) * (PAGE_HEIGHT + PAGE_GAP) + (page > 1 ? 40 : 0), height: page === 1 ? 833.701 : PAGE_HEIGHT }}><img src={`./assets/luan/page-0${page}.png`} alt={`Página ${page} do artigo de Luan et al. (2025)`} draggable={false} />
              {researchEvidence[step].filter(mark => mark.page === page).map((mark, index) => <m.div key={`${step}-${index}`} className="rd-highlight" data-highlight={index} initial={{ scaleX: 0 }} animate={{ scaleX: phase >= 1 ? 1 : 0 }} transition={{ duration: reducedMotion ? 0 : .6, ease: "linear", delay: phase >= 1 && !reducedMotion ? .35 + index * .85 : 0 }} style={{ left: mark.x, top: mark.y, width: mark.width }} />)}
            </div>)}
          </m.div>
        </div><div className="rd-scrollbar"><m.i animate={{ y: thumbPosition }} transition={{ duration: reducedMotion || step === 0 ? 0 : cameraDuration - .25, delay: reducedMotion || step === 0 ? 0 : .25, ease: "linear" }} /></div><aside className="rd-pdf-tools">✎<br />▰<br />T<br />♧</aside></div>
        <div className="rd-app-status">Occurrence of regulated, emerging, and masked mycotoxins in Chinese wheat between 2021 and 2022</div>
      </m.div>
      <m.div className="rd-window rd-excel" data-window="excel" animate={{ opacity: activeApp === "pdf" ? 0 : 1, scale: activeApp === "pdf" ? .94 : 1, y: activeApp === "pdf" ? 25 : 0 }} transition={{ duration: reducedMotion ? 0 : .4 }} style={{ pointerEvents: activeApp === "pdf" ? "none" : "auto", zIndex: activeApp === "pdf" ? 1 : 3 }}>
        <div className="rd-titlebar rd-excel-title"><Icon app="excel" /><span>Salvamento automático　◉　 ▣　↶</span><b>Catalogação LAMIC.xlsx</b><WindowButtons /></div>
        <div className="rd-excel-tabs">Arquivo　 <strong>Página Inicial</strong>　 Inserir　 Layout da Página　 Fórmulas　 Dados　 Revisão　 Exibir</div>
        <div className="rd-excel-ribbon"><span className="rd-paste">▣<small>Colar</small></span><div><span className="rd-input">Calibri　⌄</span> <span className="rd-input">12　⌄</span><br /><b>N</b>　<i>I</i>　<u>S</u>　│　▰　<span style={{ color: "#c93227" }}>A</span></div><div>☰　☷　☰　 ↩<br /><small>Alinhamento</small></div><div><span className="rd-input">Geral　　　　　　 ⌄</span><br />＄　%　 ,　 .00</div><div>▦　　▥<br /><small>Formatar como tabela</small></div></div>
        <div className="rd-formula"><span>{String.fromCharCode(65 + activeCell)}2</span><span>×　✓　<i>ƒx</i></span><b>{cells[activeCell]}</b></div>
        <div className="rd-grid"><table><colgroup><col style={{ width: 38 }} />{columnWidths.map((width, i) => <col key={i} style={{ width }} />)}</colgroup><thead><tr><th />{["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"].map(letter => <th key={letter}>{letter}</th>)}</tr></thead><tbody><tr><th>1</th>{columnLabels.map(title => <td className="rd-column-title" key={title}>{title}<span>⌄</span></td>)}</tr><tr><th>2</th>{cells.map((value, i) => <td key={i} data-cell={i} className={`${i === activeCell ? "rd-selected-cell" : ""} ${value ? "rd-filled-cell" : ""}`}><span>{value}</span></td>)}</tr>{[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(row => <tr key={row}><th>{row}</th>{cells.map((_, i) => <td key={i} />)}</tr>)}</tbody></table>
        </div><div className="rd-sheet-tabs">‹　›　 <strong>Ocorrências</strong>　 ＋<span>Pronto　　　　　　　　　− ━━━━━ ＋　100%</span></div>
      </m.div>
      {presentationNote && ready && activeApp === "excel" && <m.aside className="rd-presentation-note" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : .4 }}>
        <span className="rd-note-label">Nota da apresentação</span>
        <p>{presentationNote}</p>
      </m.aside>}
      {step === 4 && activeApp !== "pdf" && <m.div className="rd-thought rd-presentation-note" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : .35, delay: reducedMotion ? 0 : .4 }}>
        <span className="rd-note-label">Nota da apresentação</span>
        <strong>Nem todo valor está pronto para transcrever.</strong>
        <p>6 positivas entre 17 amostras de Shanxi.</p>
        <div className="rd-thought-formula"><span><b>6</b><small>positivas</small></span><i>÷</i><span><b>17</b><small>amostras</small></span><i>× 100</i></div>
      </m.div>}
      <m.div className="rd-calculator" data-window="calculator" animate={{ opacity: activeApp === "calculator" ? 1 : 0, scale: activeApp === "calculator" ? 1 : .8, y: activeApp === "calculator" ? 0 : 40 }} transition={{ duration: reducedMotion ? 0 : .35 }} style={{ pointerEvents: activeApp === "calculator" ? "auto" : "none", zIndex: 4 }}>
        <div className="rd-calc-title">Calculadora <WindowButtons /></div><h2>☰　Padrão　 <span>◴</span></h2><div className="rd-calc-expression">{expression || "\u00a0"}</div><div className={`rd-calc-result ${calcPhase >= 4 ? "rd-calc-long" : ""}`}>{calcDisplay}</div><div className="rd-calc-memory">MC　 MR　 M+　 M−　 MS</div><div className="rd-calc-keys">{["%", "CE", "C", "⌫", "¹/ₓ", "x²", "√x", "÷", "7", "8", "9", "×", "4", "5", "6", "−", "1", "2", "3", "+", "+/−", "0", ",", "="].map(key => <div key={key} className={`${key === "=" ? "rd-equals" : ""} ${step === 4 && ((calcPhase === 1 && key === "6") || (calcPhase === 2 && key === "÷") || (calcPhase === 3 && key === "×") || (calcPhase === 4 && key === "=")) ? "rd-key-pressed" : ""}`}>{key}</div>)}</div>
      </m.div>
      <m.div className="rd-cursor" aria-hidden="true" initial={false} animate={cursor} transition={{ duration: reducedMotion ? 0 : phase === 0 && step > 0 && step < 4 ? cameraDuration : phase === 1 && marks.length ? markDuration : .55, ease: phase <= 1 ? "linear" : "easeInOut", times: phase === 0 && step > 0 && step < 4 ? [0, .25 / cameraDuration, 1] : phase === 1 && marks.length ? dragTimes : undefined }}>
        <svg width="23" height="30" viewBox="0 0 23 30"><path d="M2 2v23l6-6 4 9 4-2-4-9h9Z" fill="white" stroke="#111" strokeWidth="1.7" strokeLinejoin="round" /></svg>
        {((phase === 0 && step > 0 && step < 4) || typing.click || (step === 5 && phase === 1) || (step === 4 && phase !== 2 && phase < 7)) && <span key={`${step}-${phase}-${typing.column}`} className="rd-cursor-click" style={{ animationDelay: typing.click ? "0s" : step >= 4 ? ".55s" : phase === 0 ? ".25s" : "0s" }} />}
      </m.div>
      <div className="rd-activity" role="status" aria-live="polite" data-ready={ready}>
        <span className={`rd-activity-box ${ready ? "is-complete" : ""}`}>{ready ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-9" /></svg> : <i className="rd-activity-spinner" />}</span>
        <span>{activity}</span>
      </div>
      <div className="rd-taskbar"><span className="rd-windows-logo"><i /><i /><i /><i /></span><span className="rd-search">⌕　Pesquisar</span><button aria-label="Mostrar artigo no Acrobat" onClick={() => setManualApp("pdf")} className={activeApp === "pdf" ? "rd-task-active" : ""}><Icon app="pdf" /></button><button aria-label="Mostrar planilha no Excel" onClick={() => setManualApp("excel")} className={activeApp === "excel" ? "rd-task-active" : ""}><Icon app="excel" /></button>{<button title="Calculadora" aria-label="Mostrar calculadora" onClick={() => setManualApp("calculator")} className={activeApp === "calculator" ? "rd-task-active" : step < 4 || (step === 4 && phase < 2) ? "rd-task-pinned" : ""}><Icon app="calculator" /></button>}<div className="rd-tray" aria-label="Bandeja do Windows">
        <svg viewBox="0 0 24 24" aria-label="Ícones ocultos"><path d="m7 14 5-5 5 5" /></svg>
        <svg viewBox="0 0 24 24" className="rd-microphone" aria-label="Microfone"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 10v2a6 6 0 0 0 12 0v-2M12 18v3m-3 0h6" /></svg>
        <svg viewBox="0 0 24 24" aria-label="Rede"><rect x="3" y="4" width="18" height="13" rx="1" /><path d="M12 17v4m-4 0h8" /></svg>
        <svg viewBox="0 0 24 24" aria-label="Volume"><path d="M4 9h4l5-4v14l-5-4H4Zm12-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" /></svg>
        <span className="rd-clock">19:10<small>06/12/2026</small></span>
        <svg viewBox="0 0 24 24" aria-label="Não perturbe"><path d="M7 9a5 5 0 0 0-2 4v4l-2 2h14m-9 2h4M13 3h7l-7 7h7" /></svg>
      </div></div>
    </div>
  </Slide>;
}
export function ResearchStart(p: SlideProps) { return <ResearcherDesktop step={0} reducedMotion={p.reducedMotion} />; }
export function ResearchResult(p: SlideProps) { return <ResearcherDesktop step={3} reducedMotion={p.reducedMotion} />; }
export function ResearchSamples(p: SlideProps) { return <ResearcherDesktop step={1} reducedMotion={p.reducedMotion} />; }
export function ResearchMethod(p: SlideProps) { return <ResearcherDesktop step={2} reducedMotion={p.reducedMotion} />; }
export function ResearchCalculate(p: SlideProps) { return <ResearcherDesktop step={4} reducedMotion={p.reducedMotion} />; }
export function ResearchComplete(p: SlideProps) { return <ResearcherDesktop step={5} reducedMotion={p.reducedMotion} />; }
