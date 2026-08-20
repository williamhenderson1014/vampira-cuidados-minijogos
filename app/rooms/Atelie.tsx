"use client";

import { useState } from "react";
import { REGIOES_PINTURA, TINTAS, type RegiaoPintura } from "@/lib/mock";
import { PartesMorcego } from "../components/formas";

type Props = {
  pintura: Record<RegiaoPintura, string | null>;
  aoPintar: (regiao: RegiaoPintura, cor: string) => void;
  aoLimpar: () => void;
};

const PAPEL = "#F7EFFA";
const TRACO = "#150C22";

export default function Atelie({ pintura, aoPintar, aoLimpar }: Props) {
  const [cor, setCor] = useState(TINTAS[0]);
  const feitas = REGIOES_PINTURA.filter((r) => pintura[r]).length;
  const preenche = (r: RegiaoPintura) => pintura[r] ?? PAPEL;

  return (
    <div className="sala" key="atelie">
      <div className="sala-topo">
        <h3 className="sala-titulo">Livro de pintar</h3>
        <p className="sala-linha">Escolha uma cor e toque na parte do desenho. A página fica salva do jeito que você deixou.</p>
      </div>
      <div className="sala-corpo">
        <svg viewBox="0 0 260 196" style={{ width: "100%", borderRadius: 16, background: PAPEL }}>
          <g stroke={TRACO} strokeWidth="2.4" strokeLinejoin="round">
            <rect x="0.5" y="0.5" width="259" height="195" rx="14" className="regiao" fill={preenche("ceu")} onClick={() => aoPintar("ceu", cor)} />
            <circle cx="204" cy="46" r="25" className="regiao" fill={preenche("lua")} onClick={() => aoPintar("lua", cor)} />
            <g className="regiao" fill={preenche("estrelas")} onClick={() => aoPintar("estrelas", cor)}>
              <path d="m40 30 4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
              <path d="m92 62 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
              <path d="m150 26 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
            </g>
            <g
              className="regiao"
              fill={preenche("morcego")}
              onClick={() => aoPintar("morcego", cor)}
              transform="translate(96 56) scale(1.3)"
              strokeWidth="1.9"
            >
              <PartesMorcego />
            </g>
            <path
              className="regiao"
              fill={preenche("castelo")}
              onClick={() => aoPintar("castelo", cor)}
              d="M170 160v-56h10V88h10v16h14V78h10v26h14v16h10v40z"
            />
            <path className="regiao" fill={preenche("colina")} onClick={() => aoPintar("colina", cor)} d="M0 196v-38c50-16 96-16 130 0 40 17 88 17 130 0v38z" />
            <path
              className="regiao"
              fill={preenche("caixao")}
              onClick={() => aoPintar("caixao", cor)}
              d="M52 96h34l10 30-10 44H52l-10-44z"
            />
            <path className="regiao" fill={preenche("vela")} onClick={() => aoPintar("vela", cor)} d="M124 170v-38h16v38zm8-44c-7-6-7-12 0-20 7 8 7 14 0 20z" />
            <g style={{ pointerEvents: "none" }} strokeWidth="2.2" fill="#150C22">
              <path d="M69 112v34M58 126h22" />
              <path d="M188 160v-22h14v22M212 122h10M228 122h10" />
            </g>
          </g>
        </svg>

        <div className="tintas">
          {TINTAS.map((t) => (
            <button key={t} className={`tinta${cor === t ? " ativa" : ""}`} style={{ background: t }} onClick={() => setCor(t)} aria-label={`cor ${t}`} />
          ))}
        </div>

        <div className="progresso-pintura">
          <span>
            {feitas} de {REGIOES_PINTURA.length} partes pintadas
          </span>
          <button className="botao-suave" onClick={aoLimpar} disabled={feitas === 0}>
            Começar de novo
          </button>
        </div>
      </div>
    </div>
  );
}
