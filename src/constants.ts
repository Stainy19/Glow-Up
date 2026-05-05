export const MOTIVATIONAL_PHRASES = [
  "Você é mais forte do que imagina.",
  "O progresso é melhor que a perfeição.",
  "Um passo de cada vez, mas sempre em frente.",
  "Sua jornada é única, honre seu ritmo.",
  "A constância é a chave para o brilho.",
];

export const LEVELS = [
  "Início",
  "Crescendo",
  "Florescendo",
  "Brilhando",
  "Miss 👑"
];

export const TEN_DAY_PLAN = [
  {
    day: 1,
    title: "Despertar da Autoestima",
    mission: "Escreva 3 coisas que você ama em si mesma.",
    workout: "Alongamento leve (10 min)",
    phrase: "Hoje eu escolho me amar primeiro."
  },
  {
    day: 2,
    title: "Hidratação e Foco",
    mission: "Beba 2L de água e evite telas antes de dormir.",
    workout: "Caminhada rápida (15 min)",
    phrase: "Meu corpo é meu templo."
  },
  {
    day: 3,
    title: "Poder da Gratidão",
    mission: "Agradeça por 3 conquistas da semana.",
    workout: "Agachamentos (3 séries de 10)",
    phrase: "A gratidão transforma o que temos em suficiente."
  },
  {
    day: 4,
    title: "Mente Serena",
    mission: "Faça 5 minutos de respiração consciente.",
    workout: "Alongamento total (15 min)",
    phrase: "Paz interior é o maior luxo."
  },
  {
    day: 5,
    title: "Movimento e Energia",
    mission: "Dê 5.000 passos hoje.",
    workout: "Prancha (3x 30 segundos)",
    phrase: "Eu sou capaz de superar meus limites."
  },
  {
    day: 6,
    title: "Ritual de Beleza",
    mission: "Faça um skincare completo ou banho relaxante.",
    workout: "Caminhada (20 min)",
    phrase: "Cuidar de mim não é egoísmo."
  },
  {
    day: 7,
    title: "Alimentação Consciente",
    mission: "Faça uma refeição sem distrações (celular/TV).",
    workout: "Agachamentos e Prancha",
    phrase: "Eu nutro meu corpo com amor."
  },
  {
    day: 8,
    title: "Organização e Paz",
    mission: "Organize um espaço que te incomoda em casa.",
    workout: "Alongamento (10 min)",
    phrase: "Ambiente limpo, mente clara."
  },
  {
    day: 9,
    title: "Conexão Social",
    mission: "Mande uma mensagem de carinho para alguém especial.",
    workout: "Caminhada dinâmica (25 min)",
    phrase: "Amor compartilhado é amor multiplicado."
  },
  {
    day: 10,
    title: "Brilho Final",
    mission: "Celebre sua jornada dos 10 dias!",
    workout: "Sua atividade favorita",
    phrase: "Eu sou uma nova versão de mim mesma."
  }
];

export const PROTEINS = ["Carne", "Frango", "Peixe", "Ovo", "Vegetariano", "Whey 🥤"];
export const CARBS = ["Arroz", "Batata", "Tapioca", "Macarrão"];
export const VEGGIES = ["Brócolis", "Cenoura", "Alface", "Abobrinha", "Couve"];

export const RECIPES: Record<string, { title: string; ingredients: string[]; instructions: string[] }> = {
  "Frango com Brócolis": {
    title: "Frango com Brócolis e Arroz",
    ingredients: ["150g de Peito de Frango", "1 xícara de Brócolis", "1/2 xícara de Arroz", "Temperos naturais"],
    instructions: ["Grelhe o frango com fios de azeite", "Cozinhe o brócolis no vapor", "Sirva com o arroz soltinho"]
  },
  "Omelete Proteico": {
    title: "Omelete de Legumes",
    ingredients: ["2 Ovos", "Abobrinha ralada", "Cenoura ralada", "Sal e pimenta"],
    instructions: ["Bata os ovos com os legumes", "Cozinhe em fogo baixo com tampa", "Dobre ao meio e sirva"]
  },
  "Shake de Whey": {
    title: "Shake Matinal Vidona",
    ingredients: ["1 dose de Whey", "200ml de água ou leite", "1 banana", "Aveia"],
    instructions: ["Bata tudo no liquidificador", "Beba gelado"]
  }
};
