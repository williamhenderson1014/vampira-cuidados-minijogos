"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Vampira, { type Humor } from "./Vampira";
import Atelie from "../rooms/Atelie";
import Salao from "../rooms/Salao";
import Album from "../rooms/Album";
import {
  BATONS,
  CUSTO_PACOTE,
  ESMALTES,
  FALAS,
  FALAS_FELIZ,
  FIGURINHAS,
  NECESSIDADES,
  REGIOES_PINTURA,
  SOMBRAS,
  type ChaveNecessidade,
  type RegiaoPintura,
} from "@/lib/mock";
import { IconeAlbum, IconeBatom, IconeBolha, IconeCama, IconeCoracao, IconeGota, IconeLua, IconeMoeda, IconePaleta, IconeTaca, IconeZeta } from "./icones";

type Sala = "quarto" | "atelie" | "salao" | "album";
type Particula = { id: number; x: number; atraso: number; tipo: ChaveNecessidade };

const PINTURA_VAZIA = Object.fromEntries(REGIOES_PINTURA.map((r) => [r, null])) as Record<RegiaoPintura, string | null>;

export default function Jogo() {
  const [sala, setSala] = useState<Sala>("quarto");
  const [necessidades, setNecessidades] = useState<Record<ChaveNecessidade, number>>({ fome: 38, higiene: 64, sono: 79 });
  const [moedas, setMoedas] = useState(72);
  const [xp, setXp] = useState(40);
  const [look, setLook] = useState({ batom: BATONS[0], sombra: SOMBRAS[0], esmalte: ESMALTES[0] });
  const [pintura, setPintura] = useState<Record<RegiaoPintura, string | null>>(PINTURA_VAZIA);
  const [pinturaPaga, setPinturaPaga] = useState(false);
  const [figurinhas, setFigurinhas] = useState<string[]>(["f1", "f2", "f5"]);
  const [novas, setNovas] = useState<string[]>([]);
  const [humor, setHumor] = useState<Humor>("triste");
  const [reagindo, setReagindo] = useState(false);
  const [particulas, setParticulas] = useState<Particula[]>([]);
  const [aviso, setAviso] = useState<string | null>(null);
  const [fala, setFala] = useState<string | null>(null);
  const [pulso, setPulso] = useState(false);
  const contador = useRef(0);

  const nivel = 1 + Math.floor(xp / 100);
  const progressoNivel = (xp % 100) / 100;

  const critica = useMemo(() => {
    const ordenadas = [...NECESSIDADES].sort((a, b) => necessidades[a.chave] - necessidades[b.chave]);
    return ordenadas[0];
  }, [necessidades]);

  useEffect(() => {
    const t = setInterval(() => {
      setNecessidades((atual) => {
        const proximo = { ...atual };
        for (const n of NECESSIDADES) proximo[n.chave] = Math.max(0, Math.round((proximo[n.chave] - n.queda) * 10) / 10);
        return proximo;
      });
    }, 1300);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (reagindo) return;
    setHumor(necessidades[critica.chave] < 45 ? "triste" : "feliz");
    setFala(necessidades[critica.chave] < 45 ? FALAS[critica.chave] : null);
  }, [necessidades, critica, reagindo]);

  const mostrarAviso = useCallback((texto: string) => {
    setAviso(texto);
    setTimeout(() => setAviso(null), 2200);
  }, []);

  const ganhar = useCallback((quantia: number, experiencia: number) => {
    setMoedas((m) => m + quantia);
    setXp((x) => x + experiencia);
    setPulso(true);
    setTimeout(() => setPulso(false), 460);
  }, []);

  const cuidar = useCallback(
    (chave: ChaveNecessidade) => {
      setNecessidades((atual) => ({ ...atual, [chave]: 100 }));
      ganhar(8, 14);
      setReagindo(true);
      setHumor(chave === "sono" ? "dormindo" : "feliz");
      setFala(chave === "sono" ? "Boa noite" : FALAS_FELIZ[contador.current % FALAS_FELIZ.length]);
      const lote: Particula[] = Array.from({ length: 5 }, (_, i) => ({
        id: contador.current++ * 10 + i,
        x: 16 + i * 17 + (i % 2) * 6,
        atraso: i * 0.14,
        tipo: chave,
      }));
      setParticulas((p) => [...p, ...lote]);
      setTimeout(() => setParticulas((p) => p.filter((x) => !lote.some((l) => l.id === x.id))), 1600);
      setTimeout(() => setReagindo(false), 1700);
    },
    [ganhar]
  );

  const pintar = useCallback(
    (regiao: RegiaoPintura, cor: string) => {
      setPintura((atual) => {
        const proximo = { ...atual, [regiao]: cor };
        const completas = REGIOES_PINTURA.filter((r) => proximo[r]).length;
        if (completas === REGIOES_PINTURA.length && !pinturaPaga) {
          setPinturaPaga(true);
          ganhar(15, 30);
          setTimeout(() => mostrarAviso("Página concluída, 15 moedas para o álbum"), 260);
        }
        return proximo;
      });
    },
    [ganhar, mostrarAviso, pinturaPaga]
  );

  const limparPintura = useCallback(() => {
    setPintura(PINTURA_VAZIA);
    setPinturaPaga(false);
  }, []);

  const trocarLook = useCallback(
    (parte: "batom" | "sombra" | "esmalte", cor: string) => {
      setLook((l) => ({ ...l, [parte]: cor }));
      setXp((x) => x + 3);
      mostrarAviso("A Kulr já está assim no quarto");
    },
    [mostrarAviso]
  );

  const abrirPacote = useCallback(() => {
    const faltando = FIGURINHAS.filter((f) => !figurinhas.includes(f.id));
    if (moedas < CUSTO_PACOTE || faltando.length === 0) return;
    const sorteadas = faltando.sort(() => Math.random() - 0.5).slice(0, 2).map((f) => f.id);
    setMoedas((m) => m - CUSTO_PACOTE);
    setFigurinhas((f) => [...f, ...sorteadas]);
    setNovas(sorteadas);
    setTimeout(() => setNovas([]), 1000);
    mostrarAviso(sorteadas.length > 1 ? "Duas figurinhas novas no álbum" : "Uma figurinha nova no álbum");
  }, [figurinhas, moedas, mostrarAviso]);

  const abas: { chave: Sala; nome: string; icone: React.ReactNode }[] = [
    { chave: "quarto", nome: "Quarto", icone: <IconeCama /> },
    { chave: "atelie", nome: "Pintar", icone: <IconePaleta /> },
    { chave: "salao", nome: "Salão", icone: <IconeBatom /> },
    { chave: "album", nome: "Álbum", icone: <IconeAlbum /> },
  ];

  const particulaIcone = (tipo: ChaveNecessidade) => {
    if (tipo === "fome") return <IconeCoracao className="cor-magenta" />;
    if (tipo === "higiene") return <IconeBolha className="cor-lilas" />;
    return <IconeZeta className="cor-lilas" />;
  };

  return (
    <div className="aparelho" id="jogar">
      <div className="tela">
        <div className="hud">
          <div className="retrato">
            <svg className="retrato-anel" width="46" height="46" viewBox="0 0 46 46">
              <circle cx="23" cy="23" r="21" fill="none" stroke="rgba(247,239,250,0.16)" strokeWidth="3" />
              <circle
                cx="23"
                cy="23"
                r="21"
                fill="none"
                stroke="#A97BFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={131.9}
                strokeDashoffset={131.9 * (1 - progressoNivel)}
                style={{ transition: "stroke-dashoffset .5s ease" }}
              />
            </svg>
            <div className="retrato-cara">
              <div style={{ position: "absolute", width: 80, left: -17, top: -6 }}>
                <Vampira humor={humor} batom={look.batom} sombra={look.sombra} esmalte={look.esmalte} />
              </div>
            </div>
            <b className="nivel-etiqueta">nv {nivel}</b>
          </div>
          <div className="hud-nome">
            Kulr
            <span>{Math.round(progressoNivel * 100)} por cento do nível</span>
          </div>
          <div className={`moedas${pulso ? " pulso" : ""}`}>
            <IconeMoeda />
            {moedas}
          </div>
        </div>

        <div className="palco">
          {sala === "quarto" && (
            <div className="sala" key="quarto">
              <svg className="cenario" viewBox="0 0 340 520" preserveAspectRatio="xMidYMid slice">
                <rect width="340" height="520" fill="#150C22" />
                <path d="M0 330h340v190H0z" fill="#241536" />
                <path d="M0 330h340v4H0z" fill="rgba(247,239,250,0.14)" />
                <path d="M26 60h116v168a58 58 0 0 1-116 0z" fill="#2E1B4A" stroke="rgba(247,239,250,0.3)" strokeWidth="3" />
                <circle cx="84" cy="132" r="34" fill="#A97BFF" opacity=".92" />
                <circle cx="72" cy="124" r="7" fill="#241536" opacity=".32" />
                <circle cx="94" cy="145" r="4.5" fill="#241536" opacity=".28" />
                <path d="M84 60v230M26 176h116" stroke="rgba(247,239,250,0.22)" strokeWidth="3" />
                <path d="M14 286h140" stroke="rgba(247,239,250,0.3)" strokeWidth="5" strokeLinecap="round" />
                <g fill="#F7EFFA">
                  <circle className="estrela" cx="196" cy="72" r="2.6" />
                  <circle className="estrela" cx="286" cy="118" r="3" />
                  <circle className="estrela" cx="232" cy="164" r="2.2" />
                  <circle className="estrela" cx="300" cy="228" r="2.4" />
                </g>
                <path d="M206 330v-92c0-8 6-14 14-14h74c8 0 14 6 14 14v92z" fill="#241536" stroke="rgba(247,239,250,0.18)" strokeWidth="3" />
                <path d="M206 268h102" stroke="rgba(247,239,250,0.14)" strokeWidth="3" />
                <path d="M250 232v-16a7 7 0 0 1 14 0v16" fill="none" stroke="#FF3D77" strokeWidth="4" />
                <rect x="228" y="284" width="58" height="30" rx="6" fill="#FF3D77" opacity=".75" />
                <ellipse cx="170" cy="440" rx="118" ry="26" fill="rgba(169,123,255,0.12)" />
              </svg>

              <div className="necessidades">
                {NECESSIDADES.map((n) => {
                  const valor = necessidades[n.chave];
                  return (
                    <div className="necessidade" key={n.chave}>
                      <div className="necessidade-icone">
                        {n.chave === "fome" ? <IconeTaca tamanho={15} /> : n.chave === "higiene" ? <IconeGota tamanho={15} /> : <IconeLua tamanho={15} />}
                      </div>
                      <div className="barra">
                        <i className={valor < 35 ? "baixa" : ""} style={{ width: `${valor}%` }} />
                      </div>
                      <small>{Math.round(valor)}</small>
                    </div>
                  );
                })}
              </div>

              {fala && <div className="balao">{fala}</div>}

              <div className={`personagem${reagindo ? " reagindo" : ""}`}>
                <Vampira humor={humor} batom={look.batom} sombra={look.sombra} esmalte={look.esmalte} />
                {particulas.map((p) => (
                  <span className="particula" key={p.id} style={{ left: p.x + 46, bottom: 130, animationDelay: `${p.atraso}s` }}>
                    {particulaIcone(p.tipo)}
                  </span>
                ))}
              </div>

              <div className="acoes">
                {NECESSIDADES.map((n) => (
                  <button
                    key={n.chave}
                    className={`acao${necessidades[n.chave] < 35 ? " urgente" : ""}`}
                    onClick={() => cuidar(n.chave)}
                    aria-label={n.acao}
                  >
                    <span className="acao-circulo">
                      {n.chave === "fome" ? <IconeTaca tamanho={26} /> : n.chave === "higiene" ? <IconeGota tamanho={26} /> : <IconeLua tamanho={26} />}
                    </span>
                    <span>{n.acao}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {sala === "atelie" && <Atelie pintura={pintura} aoPintar={pintar} aoLimpar={limparPintura} />}
          {sala === "salao" && <Salao look={look} aoTrocar={trocarLook} />}
          {sala === "album" && <Album possui={figurinhas} novas={novas} moedas={moedas} aoAbrir={abrirPacote} />}

          {aviso && <div className="aviso">{aviso}</div>}
        </div>

        <nav className="rodape-jogo">
          {abas.map((a) => (
            <button key={a.chave} className={`aba${sala === a.chave ? " ativa" : ""}`} onClick={() => setSala(a.chave)}>
              {a.icone}
              <span>{a.nome}</span>
              {sala === a.chave ? <i className="aba-marca" /> : <i style={{ height: 4 }} />}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
