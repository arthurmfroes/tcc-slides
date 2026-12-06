import { Header, Metric, Panel, Slide, Text } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";

export function Slide18Coverage(_: SlideProps) {
  return (
    <Slide>
      <Header title="Correspondência com a catalogação" number={28} section="Resultados" />
      <Metric value="19" label="artigos comparados" left={120} width={250} />
      <Metric value="673" label="registros do sistema" left={395} width={250} />
      <Metric value="233" label="registros na planilha" left={670} width={250} />
      <Metric value="226" label="registros pareados" left={945} width={250} color="var(--green)" />
      <Panel tone="blue" style={{ left: 170, top: 445, width: 940, height: 105 }}>
        <Text style={{ left: 40, top: 13, width: 220, height: 70, fontSize: 48, fontWeight: 700, color: "var(--green)", textAlign: "center" }}>97,0%</Text>
        <Text style={{ left: 270, top: 21, width: 620, height: 66, fontSize: 24, lineHeight: 1.3, fontWeight: 700, color: "var(--navy)" }}>dos registros da planilha tiveram uma ocorrência correspondente produzida pelo sistema</Text>
      </Panel>
      <Text style={{ left: 330, top: 592, width: 620, height: 35, fontSize: 22, fontWeight: 700, color: "var(--orange)", textAlign: "center" }}>447 registros do sistema ficaram sem par na planilha.</Text>
    </Slide>
  );
}
