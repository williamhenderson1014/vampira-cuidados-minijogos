"use client";

import { CUSTO_PACOTE, FIGURINHAS, type Figurinha } from "@/lib/mock";
import { IconeMoeda } from "../components/icones";
import { PartesMorcego } from "../components/formas";

type Props = {
  possui: string[];
  novas: string[];
  moedas: number;
  aoAbrir: () => void;
};

function Figura({ forma }: { forma: Figurinha["forma"] }) {
  const comum = { fill: "#A97BFF" };
  switch (forma) {
    case "morcego":
      return (
        <svg width="38" height="21" viewBox="0 0 48 26" fill="#A97BFF">
          <PartesMorcego />
        </svg>
      );
    case "lua":
      return (
        <svg width="32" height="32" viewBox="0 0 24 24">
          <path d="M20 14.4A8.2 8.2 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4z" {...comum} />
        </svg>
      );
    case "caixao":
      return (
        <svg width="30" height="34" viewBox="0 0 24 28">
          <path d="M7 2h10l3 9-3 15H7L4 11z" {...comum} />
          <path d="M11 9h2v3h3v2h-3v3h-2v-3H8v-2h3z" fill="#241536" />
        </svg>
      );
    case "pocao":
      return (
        <svg width="30" height="34" viewBox="0 0 24 28">
          <path d="M10 3h4v6l4 8a5 5 0 0 1-4.6 7h-2.8A5 5 0 0 1 6 17l4-8z" {...comum} />
          <path d="M8.4 17h7.2a3.6 3.6 0 0 1-3.6 5.4A3.6 3.6 0 0 1 8.4 17z" fill="#FF3D77" />
        </svg>
      );
    case "gato":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24">
          <path d="M5 9 4 3l5 3.2a10 10 0 0 1 6 0L20 3l-1 6c1 1.4 1.6 3 1.6 4.7 0 4.4-3.9 7.3-8.6 7.3s-8.6-2.9-8.6-7.3C3.4 12 4 10.4 5 9z" {...comum} />
          <circle cx="9.4" cy="13" r="1.4" fill="#241536" />
          <circle cx="14.6" cy="13" r="1.4" fill="#241536" />
        </svg>
      );
    case "teia":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#A97BFF" strokeWidth="1.6">
          <path d="M3 3v18h18" />
          <path d="M3 9a12 12 0 0 1 12 12M3 14a7 7 0 0 1 7 7M3 4.5A16.5 16.5 0 0 1 19.5 21" />
        </svg>
      );
    case "castelo":
      return (
        <svg width="34" height="32" viewBox="0 0 24 22">
          <path d="M2 21V8h2V4h3v4h3V2h4v6h3V4h3v4h2v13z" {...comum} />
          <path d="M10 21v-6h4v6z" fill="#241536" />
        </svg>
      );
    case "vela":
      return (
        <svg width="24" height="34" viewBox="0 0 16 28">
          <path d="M4 26V10h8v16z" {...comum} />
          <path d="M8 8c-3.4-3-3.4-6 0-10 3.4 4 3.4 7 0 10z" fill="#FF3D77" />
        </svg>
      );
    default:
      return (
        <svg width="34" height="30" viewBox="0 0 24 20">
          <path d="M2 4l5 5 5-7 5 7 5-5-2 14H4z" {...comum} />
          <circle cx="12" cy="14" r="1.8" fill="#241536" />
        </svg>
      );
  }
}

export default function Album({ possui, novas, moedas, aoAbrir }: Props) {
  const completo = possui.length === FIGURINHAS.length;
  const semMoeda = moedas < CUSTO_PACOTE;

  return (
    <div className="sala" key="album">
      <div className="sala-topo">
        <h3 className="sala-titulo">Livro de figurinhas</h3>
        <p className="sala-linha">
          As moedas de cuidar da Kulr e de pintar terminam aqui. {possui.length} de {FIGURINHAS.length} coladas.
        </p>
      </div>
      <div className="sala-corpo">
        <div className="album-grade">
          {FIGURINHAS.map((f) => {
            const tem = possui.includes(f.id);
            return (
              <div key={f.id} className={`figurinha${tem ? "" : " vazia"}${novas.includes(f.id) ? " nova" : ""}`}>
                {tem ? (
                  <>
                    <Figura forma={f.forma} />
                    <b>{f.nome}</b>
                  </>
                ) : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(247,239,250,0.5)" strokeWidth="1.8">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
        <button className="pacote" onClick={aoAbrir} disabled={completo || semMoeda}>
          {completo ? (
            "Álbum completo"
          ) : (
            <>
              <IconeMoeda tamanho={15} />
              {semMoeda ? `Faltam ${CUSTO_PACOTE - moedas} moedas para o pacote` : `Abrir pacote por ${CUSTO_PACOTE}`}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
