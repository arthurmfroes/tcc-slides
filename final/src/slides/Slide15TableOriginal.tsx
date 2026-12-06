import { Header, Slide, Text } from "../components/SlidePrimitives";
import { ZhouTableCamera } from "../components/ZhouTableCamera";
import type { SlideProps } from "../types";

export function Slide15TableOriginal({ previousIndex, reducedMotion }: SlideProps) {
  return (
    <Slide>
      <ZhouTableCamera step="page" previousIndex={previousIndex} reducedMotion={reducedMotion} />
      <Header title="Tabelas exigem um tratamento diferente do texto" number={13} section="Preparação do artigo" />
      <Text style={{ left: 500, top: 190, width: 700, fontSize: 24, lineHeight: 1.4, fontWeight: 700, color: "var(--navy)" }}>
        Linhas, colunas e cabeçalhos<br />definem o significado de cada valor.
      </Text>
      <Text style={{ left: 500, top: 370, width: 700, fontSize: 21, lineHeight: 1.45, color: "var(--ink)" }}>
        Neste exemplo: tabela girada 90°.<br />Zhou et al. (2024), Tabela 6, página 7.
      </Text>
    </Slide>
  );
}
