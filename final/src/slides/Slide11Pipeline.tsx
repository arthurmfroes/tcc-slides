import { Figure, Header, Slide } from "../components/SlidePrimitives";
import type { SlideProps } from "../types";

export function Slide11Pipeline(_: SlideProps) {
  return (
    <Slide>
      <Header title="Arquitetura do sistema" number={10} section="Arquitetura" />
      <Figure src="./assets/arquitetura-sistema.png" alt="Cliente, servidor, agentes, ferramentas MCP, modelos externos e armazenamento" style={{ left: 64, top: 125, width: 1152, height: 520 }} />
    </Slide>
  );
}
