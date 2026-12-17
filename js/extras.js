// ✏️ Edite somente este arquivo para personalizar o site.
const CONFIG = {
  nomes: ["Gabriel", "Renatta"],           // o primeiro nome assina as cartas
  frase: "Cada segundo com você vira memória.",

  // Formato AAAA-MM-DDTHH:MM. Ajuste o ANO e, se quiser, o horário.
  primeiroBeijo: "2026-06-10T00:00",
  namoro: "2026-06-17T00:00",

  fotoCapa: "./assets/fotos/foto-01.jpg",
  musica: "./assets/audio/musica.mp3",

  capitulos: [
    { foto: "./assets/fotos/foto-02.jpg", data: "10/06", titulo: "O primeiro beijo", legenda: "O mundo ficou em silêncio para a gente se ouvir." },
    { foto: "./assets/fotos/foto-03.jpg", data: "Um dia qualquer", titulo: "Risadas sem motivo", legenda: "Os dias comuns são os que mais quero repetir." },
    { foto: "./assets/fotos/foto-04.jpg", data: "Presente", titulo: "Cesta, abraço e sorriso", legenda: "O melhor presente continua sendo o seu sorriso." },
    { foto: "./assets/fotos/foto-05.jpg", data: "Passeio", titulo: "Na estrada", legenda: "Qualquer caminho serve, desde que seja ao seu lado." },
    { foto: "./assets/fotos/foto-06.jpg", data: "Passeio", titulo: "Lado a lado", legenda: "Com pressa ou com calma, eu escolho seguir junto." },
    { foto: "./assets/fotos/foto-07.jpg", data: "Selfie", titulo: "Nosso universo brilha", legenda: "Até o cenário combinou: com você, o meu universo brilha." }
  ],
  cliques: [
    { foto: "./assets/fotos/foto-08.jpg", data: "Detalhe", titulo: "Seu sorriso", legenda: "Meu lugar preferido de olhar." },
    { foto: "./assets/fotos/foto-09.jpg", data: "Detalhe", titulo: "Seu olhar", legenda: "Até num trajeto comum, você me faz desacelerar." },
    { foto: "./assets/fotos/foto-10.jpg", data: "Detalhe", titulo: "Seu estilo", legenda: "Cada detalhe seu tem personalidade, e eu amo todos." },
    { foto: "./assets/fotos/foto-11.jpg", data: "Espontânea", titulo: "Pausa para descansar", legenda: "Você no meu ombro, eu fazendo pose: dupla perfeita." },
    { foto: "./assets/fotos/foto-12.jpg", data: "Espontânea", titulo: "Bobeiras", legenda: "Com filtro ou sem filtro, eu sou feliz com você." },
    { foto: "./assets/fotos/foto-13.jpg", data: "Passeio", titulo: "Com o Freddy", legenda: "Com a turma e um urso gigante, tudo vira festa." }
  ],
  cartas: [
    { titulo: "Abra quando sentir saudade", texto: "Se você está lendo isto com saudade, saiba que ela mora aqui também. Fecha os olhos e lembra do nosso último abraço: ele continua valendo até o próximo." },
    { titulo: "Abra num dia difícil", texto: "Você não precisa dar conta de tudo hoje. Respira. Eu acredito em você até nas horas em que você esquece de acreditar, e estou do seu lado." },
    { titulo: "Abra no nosso mesversário", texto: "Mais um mês escolhendo você. O que começou com um beijo virou o meu jeito favorito de contar o tempo. Obrigado por cada dia, inclusive os bagunçados." }
  ],
  frasesAmor: [
    "Com você, até o dia mais comum ganha cor.",
    "Eu não preciso de pressa: o meu lugar favorito é onde você está.",
    "Você é a minha calma e a minha alegria ao mesmo tempo.",
    "Amar você é a decisão mais fácil que eu já tomei.",
    "Se o amor tem endereço, o meu é o seu abraço.",
    "Todo dia eu escolho você de novo, e sempre com o mesmo sorriso.",
    "Você transformou o meu \"talvez\" em \"com certeza\".",
    "O melhor do meu dia é saber que você existe."
  ],
  frasesForca: [
    "Você é mais forte do que imagina. Respira e segue, um passo de cada vez.",
    "Dias difíceis passam, e você já superou todos os que apareceram até aqui.",
    "Não precisa ser perfeita. Precisa ser você, e isso já basta.",
    "Seus sonhos têm o tamanho certo: grandes. Continue.",
    "Descansar também é avançar. Cuide de você com carinho.",
    "Cada pequena conquista conta. Estou orgulhoso de você.",
    "Acredite no seu tempo: florescer não tem prazo.",
    "Se der medo, vá com medo mesmo. Eu estou torcendo por você daqui."
  ],
  promessas: [
    "Ouvir você de verdade, mesmo quando o assunto for difícil.",
    "Comemorar cada conquista sua como se fosse minha.",
    "Estar por perto nos dias bons e, principalmente, nos ruins.",
    "Continuar te surpreendendo com os pequenos detalhes.",
    "Fazer da nossa história a minha parte favorita da vida."
  ],
  // 🎵 Para cada música: titulo, artista e dedicatoria são exibidos.
  // capa/audio/link são opcionais. "busca" (opcional) é o texto usado na busca automática da capa/trecho.
  // "youtube" (opcional): ID do vídeo (o que vem depois de v= no link). Toca a música inteira no próprio site. Sem eles, o site tenta buscar a capa e um trecho de 30s automaticamente.
  musicas: [
    { titulo: "Linha do Equador", artista: "Djavan", busca: "Linha do Equador Djavan", dedicatoria: "Porque o mundo é grande, mas o meu norte é você.", capa: "", audio: "", link: "" },
    { titulo: "Ma Meilleure Ennemie", artista: "Stromae & Pomme", dedicatoria: "Para lembrar que a gente é dupla até nas brigas bobas.", capa: "", audio: "", link: "" },
    { titulo: "She's My Collar", artista: "Gorillaz feat. Kali Uchis", dedicatoria: "Pelo seu jeito único, que nenhuma playlist explica.", capa: "", audio: "", link: "" },
    { titulo: "She", artista: "Tyler, The Creator · Goblin", busca: "She Goblin Tyler, The Creator", youtube: "ojniidkRyqs", dedicatoria: "Porque toda vez que penso em você, essa música toca na minha cabeça.", capa: "", audio: "", link: "" },
    { titulo: "Lonely Day", artista: "System of a Down", dedicatoria: "Para os dias em que você precisar lembrar que não está sozinha.", capa: "", audio: "", link: "" }
  ],
  motivos: [
    "Porque você faz um dia comum parecer especial.",
    "Porque o seu riso desarma qualquer mau humor.",
    "Porque com você eu posso ser exatamente quem sou.",
    "Porque você lembra dos detalhes que eu nem percebi ter contado.",
    "Porque o seu abraço tem gosto de casa.",
    "Porque você me faz querer ser alguém melhor.",
    "Porque até o silêncio ao seu lado é bom.",
    "Porque você cuida de quem ama sem pedir nada em troca.",
    "Porque o seu sorriso de aparelho é o meu favorito do mundo."
  ],
  linhaDoTempo: [
    { data: "10/06", titulo: "Primeiro Beijo", texto: "Onde tudo começou a fazer sentido." },
    { data: "17/06", titulo: "Início do Namoro", texto: "O dia em que viramos “nós”." },
    { data: "Hoje", titulo: "Mais um capítulo", texto: "Cada foto desta página é um pedacinho do que a gente vive." },
    { data: "Em breve", titulo: "Nossa primeira viagem", texto: "Malas, fotos tortas e muitas histórias." },
    { data: "Futuro", titulo: "Nossos planos", texto: "Conquistas que vamos comemorar juntos." }
  ],
  mensagemFinal: "A melhor parte da nossa história é que ela está só começando. Eu te amo."
};
