"use client";

import Vampira from "../components/Vampira";
import { BATONS, ESMALTES, SOMBRAS } from "@/lib/mock";

type Props = {
  look: { batom: string; sombra: string; esmalte: string };
  aoTrocar: (parte: "batom" | "sombra" | "esmalte", cor: string) => void;
};

export default function Salao({ look, aoTrocar }: Props) {
  const grupos: { parte: "batom" | "sombra" | "esmalte"; titulo: string; cores: string[] }[] = [
    { parte: "batom", titulo: "Batom", cores: BATONS },
    { parte: "sombra", titulo: "Sombra", cores: SOMBRAS },
    { parte: "esmalte", titulo: "Unhas", cores: ESMALTES },
  ];

  return (
    <div className="sala" key="salao">
      <div className="sala-topo">
        <h3 className="sala-titulo">Salão da Kulr</h3>
        <p className="sala-linha">O que você escolher aqui fica com ela em todo o resto do jogo, não só nesta tela.</p>
      </div>
      <div className="sala-corpo">
        <div className="previa">
          <div style={{ width: 138 }}>
            <Vampira humor="feliz" batom={look.batom} sombra={look.sombra} esmalte={look.esmalte} />
          </div>
        </div>
        {grupos.map((g) => (
          <div className="grupo-look" key={g.parte}>
            <h4>{g.titulo}</h4>
            <div className="tintas" style={{ margin: 0 }}>
              {g.cores.map((c) => (
                <button
                  key={c}
                  className={`tinta${look[g.parte] === c ? " ativa" : ""}`}
                  style={{ background: c }}
                  onClick={() => aoTrocar(g.parte, c)}
                  aria-label={`${g.titulo} ${c}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
