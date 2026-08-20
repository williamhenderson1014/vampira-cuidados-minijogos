export type ChaveNecessidade = "fome" | "higiene" | "sono";

export const NECESSIDADES: { chave: ChaveNecessidade; nome: string; inicial: number; queda: number; acao: string }[] = [
  { chave: "fome", nome: "Fome", inicial: 38, queda: 1.6, acao: "Alimentar" },
  { chave: "higiene", nome: "Banho", inicial: 64, queda: 1.1, acao: "Banho" },
  { chave: "sono", nome: "Sono", inicial: 79, queda: 0.8, acao: "Dormir" },
];

export const FALAS: Record<ChaveNecessidade, string> = {
  fome: "Minha barriga está roncando",
  higiene: "Preciso de um banho",
  sono: "Estou caindo de sono",
};

export const FALAS_FELIZ = ["Agora sim, obrigada", "Que delícia", "Você voltou", "Vamos brincar"];

export const TINTAS = ["#FF3D77", "#A97BFF", "#F7EFFA", "#2B1A44", "#FF8FB1", "#6E4BB8", "#C9B8E8", "#3F2A63"];

export const REGIOES_PINTURA = ["ceu", "lua", "estrelas", "morcego", "castelo", "colina", "caixao", "vela"] as const;

export type RegiaoPintura = (typeof REGIOES_PINTURA)[number];

export const BATONS = ["#FF3D77", "#8E2A50", "#C9B8E8", "#2B1A44", "#FF8FB1"];
export const SOMBRAS = ["#A97BFF", "#FF3D77", "#3F2A63", "#C9B8E8", "#6E4BB8"];
export const ESMALTES = ["#FF3D77", "#A97BFF", "#F7EFFA", "#2B1A44", "#FF8FB1"];

export type Figurinha = {
  id: string;
  nome: string;
  forma: "morcego" | "lua" | "caixao" | "pocao" | "gato" | "teia" | "castelo" | "vela" | "coroa";
};

export const FIGURINHAS: Figurinha[] = [
  { id: "f1", nome: "Morcego", forma: "morcego" },
  { id: "f2", nome: "Lua cheia", forma: "lua" },
  { id: "f3", nome: "Caixão", forma: "caixao" },
  { id: "f4", nome: "Poção", forma: "pocao" },
  { id: "f5", nome: "Gato preto", forma: "gato" },
  { id: "f6", nome: "Teia", forma: "teia" },
  { id: "f7", nome: "Castelo", forma: "castelo" },
  { id: "f8", nome: "Vela", forma: "vela" },
  { id: "f9", nome: "Coroa", forma: "coroa" },
];

export const CUSTO_PACOTE = 25;

export const ATIVIDADES = [
  { nome: "Banho, comida e sono", jogavel: true, texto: "O ciclo de cuidado que faz a criança voltar no dia seguinte." },
  { nome: "Livro de pintar", jogavel: true, texto: "Páginas para colorir que salvam sozinhas e rendem moedas." },
  { nome: "Salão e unhas", jogavel: true, texto: "O look escolhido aqui aparece na Kulr em todos os outros quartos." },
  { nome: "Livro de figurinhas", jogavel: true, texto: "O álbum que gasta as moedas ganhas em todo o resto." },
  { nome: "Quebra-cabeça", jogavel: false, texto: "Níveis com dificuldade crescente e recompensa no mesmo cofre." },
  { nome: "Karatê", jogavel: false, texto: "Sequência de toques no tempo certo, com energia saindo do sono." },
  { nome: "Estúdio de música", jogavel: false, texto: "Piano e guitarra, notas gravadas e tocadas de novo pela Kulr." },
  { nome: "Loja e itens", jogavel: false, texto: "Roupas e móveis comprados com a moeda única do jogo." },
];
