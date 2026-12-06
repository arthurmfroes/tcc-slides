import { Header, Slide } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";

const columns = [
  { title: "Primeiras versões", color: "var(--orange)", bg: "var(--pale)", border: "var(--line)", items: [
    "Requisições independentes; uma resposta por chamada.",
    "Registros retornados em JSON.",
    "Conciliação e correções em etapas posteriores.",
  ] },
  { title: "Versão final", color: "var(--blue)", bg: "var(--pale-blue)", border: "#c7d8ed", items: [
    "Sessões separadas para leitor, normalizador e auditor.",
    "Operações por ferramentas MCP, com validações.",
    "Novos turnos para resolver pendências e corrigir operações.",
  ] },
];

export function Slide10ArchitectureEvolution(_: SlideProps) {
  return (
    <Slide>
      <Header title="Evolução da execução" number={11} section="Processo" />

      <div
        style={{
          position: "absolute",
          left: 64,
          top: 140,
          width: 1152,
          height: 450,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
        }}
      >
        {columns.map((column) => (
          <div
            key={column.title}
            style={{
              background: column.bg,
              border: `1px solid ${column.border}`,
              borderTop: `5px solid ${column.color}`,
              borderRadius: 14,
              padding: "26px 30px",
            }}
          >
            <h2 style={{ margin: "0 0 22px", fontSize: 26, fontWeight: 700, color: "var(--navy)", lineHeight: 1.25 }}>
              {column.title}
            </h2>
            <ul style={{ margin: 0, paddingLeft: 22, display: "flex", flexDirection: "column", gap: 12 }}>
              {column.items.map((item) => (
                <li key={item} style={{ fontSize: 20, lineHeight: 1.4, color: "var(--ink)" }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 64,
          top: 612,
          width: 1152,
          fontSize: 21,
          fontWeight: 700,
          color: "var(--green)",
          textAlign: "center",
        }}
      >
        A extração deixou de depender de uma única resposta completa.
      </div>
    </Slide>
  );
}
