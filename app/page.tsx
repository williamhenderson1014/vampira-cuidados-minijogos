import Jogo from "./components/Jogo";
import { ATIVIDADES } from "@/lib/mock";
import { IconeCofre, IconeEncaixe, IconeMorcego, IconeRelogio, IconeSeta } from "./components/icones";

const ETAPAS = [
  {
    numero: "01",
    titulo: "A casca do jogo",
    texto:
      "Personagem, quarto, barras de necessidade, moeda, nível e o progresso salvo no aparelho. É a base onde toda atividade nova é encaixada depois, sem reabrir o que já está de pé.",
  },
  {
    numero: "02",
    titulo: "As atividades que já dão o tom",
    texto:
      "Pintar e o álbum de figurinhas entram cedo porque custam pouco para produzir e são as duas que a criança mostra para alguém da casa.",
  },
  {
    numero: "03",
    titulo: "As que dependem de arte e de som",
    texto:
      "Karatê e estúdio de música pedem animação nova e áudio próprio, então fazem sentido quando o traço da personagem já estiver fechado e reaproveitável.",
  },
  {
    numero: "04",
    titulo: "O que as lojas pedem antes de subir",
    texto:
      "Classificação para público infantil, política de privacidade e nada de anúncio com rastreio. Isso decide bibliotecas dentro do código, então entra no começo e não na véspera do envio.",
  },
];

export default function Pagina() {
  return (
    <>
      <header className="cabecalho">
        <div className="envelope">
          <div className="marca">
            <div className="marca-simbolo">
              <IconeMorcego tamanho={26} />
            </div>
            <div className="marca-nome">
              Vampira Kulr Tespe
              <span>bichinho virtual</span>
            </div>
          </div>
          <nav className="menu">
            <a href="#ciclo">O ciclo</a>
            <a href="#quartos">As atividades</a>
            <a href="#ordem">A ordem</a>
          </nav>
          <a className="botao-topo" href="#jogar">
            Abrir o quarto dela
          </a>
        </div>
      </header>

      <section className="abertura">
        <div className="envelope">
          <div>
            <span className="selo">Quatro atividades jogáveis aqui</span>
            <h1 className="titulo">
              A criança volta amanhã pela <em>Kulr</em>, não pela quantidade de <span className="inteiro">mini-jogos</span>.
            </h1>
            <p className="linha-fina">
              Um bichinho virtual se sustenta em duas coisas: um ciclo curto de cuidado e um progresso que todas as
              atividades alimentam. Esta página roda esse ciclo de verdade. As barras caem sozinhas enquanto você lê,
              banho e comida rendem moedas, a página de pintar rende mais, e o álbum de figurinhas é onde essas moedas
              terminam.
            </p>
            <div className="marcadores">
              <div className="marcador">
                <IconeRelogio tamanho={18} />
                <b>As barras caem em tempo real</b>
              </div>
              <div className="marcador">
                <IconeCofre tamanho={18} />
                <b>Uma moeda só para tudo</b>
              </div>
              <div className="marcador">
                <IconeEncaixe tamanho={18} />
                <b>O look segue a personagem</b>
              </div>
            </div>
          </div>
          <Jogo />
        </div>
      </section>

      <section className="secao" id="ciclo">
        <div className="envelope">
          <span className="secao-rotulo">O ciclo curto</span>
          <h2>Três toques hoje, um motivo para abrir de novo amanhã.</h2>
          <p className="introducao">
            O que prende na Angela e nos parecidos não é o número de telas, é a sensação de que alguém está esperando do
            outro lado. Essa parte é pequena de construir e é a única que não pode falhar.
          </p>
          <div className="trio">
            <article className="cartao">
              <div className="cartao-icone">
                <IconeRelogio />
              </div>
              <span className="ordem">01</span>
              <h3>As necessidades caem sozinhas</h3>
              <p>
                Fome, banho e sono descem com o tempo, cada um na sua velocidade. É daí que nasce o motivo de abrir o
                jogo à noite, e é o que precisa estar certo antes de existir qualquer mini-jogo.
              </p>
            </article>
            <article className="cartao">
              <div className="cartao-icone">
                <IconeCofre />
              </div>
              <span className="ordem">02</span>
              <h3>Cuidar paga na hora</h3>
              <p>
                Cada cuidado devolve moeda e experiência no mesmo lugar da tela. A criança entende a regra em dez
                segundos, sem tutorial, porque a recompensa aparece sempre no mesmo canto.
              </p>
            </article>
            <article className="cartao">
              <div className="cartao-icone">
                <IconeEncaixe />
              </div>
              <span className="ordem">03</span>
              <h3>Tudo desemboca no mesmo saldo</h3>
              <p>
                Pintar, escolher o batom e abrir pacote de figurinhas mexem na mesma moeda e na mesma personagem. É isso
                que segura o jogo de pé enquanto as outras atividades vão entrando.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="secao" id="quartos">
        <div className="envelope">
          <span className="secao-rotulo">As atividades</span>
          <h2>Oito atividades, um encaixe só.</h2>
          <p className="introducao">
            As quatro primeiras estão jogáveis aqui em cima. As outras entram pelo mesmo lugar, sem mexer no que já
            funciona, e é isso que permite publicar cedo e ir somando atividade a cada atualização.
          </p>
          <div className="quartos">
            {ATIVIDADES.map((a) => (
              <article className={`quarto${a.jogavel ? " jogavel" : ""}`} key={a.nome}>
                <span className="etiqueta">{a.jogavel ? "jogável aqui" : "mesmo encaixe"}</span>
                <h4>{a.nome}</h4>
                <small>{a.texto}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="secao" id="ordem">
        <div className="envelope par">
          <div>
            <span className="secao-rotulo">A ordem</span>
            <h2>O que fica pronto primeiro, e por quê.</h2>
            <p className="introducao">
              Oito atividades ao mesmo tempo viram oito atividades pela metade, e é a nota da loja que paga essa conta na
              primeira semana. Construindo a base primeiro, cada atualização entra inteira e vale um aviso novo para quem
              já baixou.
            </p>
            <p className="introducao" style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 10 }}>
              <IconeSeta />
              O quarto lá em cima é essa base, rodando.
            </p>
          </div>
          <div className="lista-motor">
            {ETAPAS.map((e) => (
              <div className="item-motor" key={e.numero}>
                <span className="numero">{e.numero}</span>
                <div>
                  <h4>{e.titulo}</h4>
                  <p>{e.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="rodape">
        <div className="envelope">
          <p>
            Vampira Kulr Tespe. Página feita para mostrar o ciclo de cuidado da personagem e como as atividades se
            encaixam nele. Moedas, níveis, figurinhas e qualquer outro número aqui são inventados como exemplo e não
            representam valores do jogo final.
          </p>
          <div className="direita">
            2026
            <br />
            William Henderson
          </div>
        </div>
      </footer>
    </>
  );
}
