import { Header, Panel, Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";

const steps = [
  "19 artigos: associação manual entre sistema e catalogação.",
  "226 pares: comparação de dez campos.",
  "Cinco artigos: investigação qualitativa das diferenças.",
  "Seis pesquisadores: uso do sistema em dois outros artigos.",
];

export function Slide17Evaluation(_: SlideProps) {
  return (
    <Slide>
      <Header title="Três frentes de avaliação" number={27} section="Avaliação" />
      {steps.map((step, index) => {
        const top = [170, 285, 400, 515][index];
        return <div key={step}>
          <Panel tone={index === 3 ? "pale" : "orange"} style={{ left: 110, top, width: 56, height: 56, background: index === 3 ? "var(--green)" : "var(--orange)" }}>
            <Text style={{ left: 0, top: 8, width: 56, height: 40, fontSize: 24, fontWeight: 700, color: "white", textAlign: "center" }}>{index + 1}</Text>
          </Panel>
          <Text style={{ left: 200, top: top + 2, width: 930, height: 78, fontSize: 23, lineHeight: 1.42, color: "var(--ink)" }}>{step}</Text>
        </div>;
      })}
    </Slide>
  );
}
