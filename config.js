// ─────────────────────────────────────────────────────────────
//  TUDO O QUE VOCÊS PRECISAM PREENCHER ESTÁ NESTE ARQUIVO.
//  Escreva sempre entre as aspas. O que ficar vazio ("") aparece
//  no site como "Em breve" ou simplesmente não aparece.
// ─────────────────────────────────────────────────────────────
window.CASAMENTO = {
  noiva: "",                 // ex.: "Maria"
  noivo: "",                 // ex.: "João"

  data: "2027-11-27",        // ano-mês-dia
  hora: "",                  // ex.: "16:30" (a contagem passa a mirar nesse horário)
  local: "",                 // ex.: "Espaço Jardim, São Paulo"
  mapa: "",                  // link do Google Maps, começando com https://
  traje: "",                 // ex.: "Esporte fino"
  confirmarAte: "",          // ex.: "27 de outubro de 2027"

  // Chave Pix que aparece quando o convidado escolhe um presente.
  // DICA: o site é público. Prefira uma chave aleatória no lugar do CPF.
  pix: {
    tipo: "telefone",        // "aleatoria", "email", "telefone" ou "cpf"
    chave: "+55 11 95993-7113",
    titular: "",             // nome de quem recebe, como está no banco
    cidade: ""               // cidade do titular, ex.: "São Paulo"
  },

  // Endereço da planilha que recebe as confirmações (passo 2 do LEIA-ME).
  planilha: "",              // https://script.google.com/macros/s/.../exec

  // Opcional: plano B se a planilha falhar. Só números, com 55 e DDD.
  whatsapp: "",              // ex.: "5511912345678"

  // Álbum. "ensaio" é o mosaico grande; "vida" são as fotos em moldura.
  ensaio: [
    { arquivo: "flores.jpg",       descricao: "O casal se beijando diante de um arranjo de flores coral" },
    { arquivo: "gargalhada.jpg",   descricao: "O casal gargalhando, com a noiva cobrindo a boca" },
    { arquivo: "riso-perto.jpg",   descricao: "O casal rindo, rosto com rosto, no jardim" },
    { arquivo: "jardim-sepia.jpg", descricao: "O casal sentado diante das folhagens, em sépia" },
    { arquivo: "olhar.jpg",        descricao: "O casal se olhando e sorrindo" },
    { arquivo: "flores-pb.jpg",    descricao: "O beijo diante das flores, em preto e branco" }
  ],
  vida: [
    { arquivo: "beijo-azul.jpg",      legenda: "Beijo na bochecha",   descricao: "O noivo beijando a noiva, de vestido azul, sob galhos floridos" },
    { arquivo: "formatura-olhar.jpg", legenda: "Dia de formatura",    descricao: "O casal se olhando, com a noiva de beca" },
    { arquivo: "milkshake.jpg",       legenda: "Milkshake para dois", descricao: "O casal quase se beijando atrás de milkshakes de morango" },
    { arquivo: "formatura-beijo.jpg", legenda: "Diploma na mão",      descricao: "O noivo beijando a noiva, que segura o canudo e uma flor" }
  ],

  // Lojinha. Para mudar um preço, troque o número. Para tirar um
  // presente, apague a linha dele. Ícones: https://phosphoricons.com
  categorias: {
    lua:    "Lua de mel",
    noiva:  "Para a noiva",
    noivo:  "Para o noivo",
    casa:   "Casa nova",
    dois:   "Vida a dois",
    zoeira: "Só na zoeira"
  },
  presentes: [
    { c: "lua",    i: "airplane-tilt",     n: "A viagem inteira",                    p: 6000, d: "Voo, hotel e passeio. Quem der este ganha cartão-postal." },
    { c: "noivo",  i: "scissors",          n: "1 ano de corte de cabelo",            p: 600,  d: "Doze visitas ao barbeiro. A noiva agradece mais que ele." },
    { c: "noiva",  i: "hand-heart",        n: "1 ano de unhas feitas",               p: 900,  d: "Doze meses de mão impecável para mostrar a aliança." },
    { c: "zoeira", i: "chair",             n: "Sentar longe daquele parente",        p: 100,  d: "Você sabe qual. A gente também sabe." },
    { c: "dois",   i: "pizza",             n: "1 ano de noite da pizza",             p: 840,  d: "Uma por mês, metade de cada para ninguém brigar." },
    { c: "casa",   i: "basket",            n: "Geladeira cheia no primeiro mês",     p: 800,  d: "Para o casal não viver só de bolo que sobrou da festa." },
    { c: "lua",    i: "bed",               n: "Uma noite no hotel",                  p: 450,  d: "Com aquele lençol que ninguém consegue ter em casa." },
    { c: "noivo",  i: "soccer-ball",       n: "Camisa nova do São Paulo",            p: 350,  d: "A atual já trabalhou demais, inclusive nas fotos." },
    { c: "noiva",  i: "flower-tulip",      n: "Flores todo mês por 1 ano",           p: 720,  d: "O noivo entrega, você paga e ele leva a fama." },
    { c: "zoeira", i: "baby",              n: "Silêncio sobre os filhos",            p: 200,  d: "Compra um ano sem ouvir \"e o bebê, quando vem?\"." },
    { c: "casa",   i: "robot",             n: "Robô aspirador",                      p: 900,  d: "Evita cerca de 80 discussões por ano. Conta nossa." },
    { c: "dois",   i: "ice-cream",         n: "Milkshake para dois",                 p: 60,   d: "De morango, com dois canudos e zero pressa." },

    { c: "lua",    i: "airplane-takeoff",  n: "Uma passagem de avião",               p: 900,  d: "A ida está garantida. A volta a gente negocia." },
    { c: "lua",    i: "fork-knife",        n: "Jantar à beira-mar",                  p: 280,  d: "Com vela, sobremesa e foto do prato antes de comer." },
    { c: "lua",    i: "sailboat",          n: "Passeio de barco",                    p: 220,  d: "O remédio para enjoo já está incluído no valor." },
    { c: "lua",    i: "flower-lotus",      n: "Massagem para o casal",               p: 350,  d: "Para desfazer o nó de um ano organizando festa." },
    { c: "lua",    i: "suitcase-rolling",  n: "Excesso de bagagem",                  p: 150,  d: "Sete dias de viagem, vinte e dois looks. Faz sentido." },
    { c: "lua",    i: "coffee",            n: "Café da manhã na cama",               p: 120,  d: "Migalhas no lençol fazem parte do pacote." },
    { c: "lua",    i: "sun-horizon",       n: "Lugar na janelinha",                  p: 90,   d: "Só tem uma. Vai ser o primeiro teste do casamento." },
    { c: "lua",    i: "drop",              n: "Protetor solar e água de coco",       p: 60,   d: "Para ninguém voltar da viagem cor de camarão." },

    { c: "noiva",  i: "bathtub",           n: "Dia de spa",                          p: 380,  d: "Celular desligado e pepino nos olhos." },
    { c: "noiva",  i: "dress",             n: "Vestido para o primeiro jantar",      p: 320,  d: "Porque \"não tenho roupa\" é um problema sério." },
    { c: "noiva",  i: "drop-half",         n: "Kit de skincare",                     p: 190,  d: "São nove passos. O noivo vai usar escondido." },
    { c: "noiva",  i: "sparkle",           n: "Hidratação depois da festa",          p: 160,  d: "Para tirar três quilos de laquê e quarenta grampos." },
    { c: "noiva",  i: "hourglass-medium",  n: "Paciência extra com o noivo",         p: 150,  d: "Estoque para os primeiros seis meses." },
    { c: "noiva",  i: "film-slate",        n: "Escolher o filme por 1 ano",          p: 99,   d: "Sem reclamação do outro lado do sofá." },
    { c: "noiva",  i: "cookie",            n: "Chocolate de emergência",             p: 70,   d: "Fica no fundo do armário. O noivo não sabe onde." },

    { c: "noivo",  i: "cooking-pot",       n: "Kit do churrasqueiro",                p: 300,  d: "Faca, tábua e avental. O dom ele diz que já tem." },
    { c: "noivo",  i: "user-focus",        n: "Barba na régua por 6 meses",          p: 240,  d: "Seis visitas para continuar igual às fotos do ensaio." },
    { c: "noivo",  i: "music-notes",       n: "Aula de dança antes da valsa",        p: 200,  d: "Investimento na segurança dos pés da noiva." },
    { c: "noivo",  i: "users-three",       n: "Futebol com os amigos",               p: 100,  d: "Vale uma noite, com hora para voltar." },
    { c: "noivo",  i: "hand-waving",       n: "Curso de lavar louça",                p: 80,   d: "Módulo avançado: a panela também conta." },
    { c: "noivo",  i: "book-open",         n: "Manual do \"sim, amor\"",             p: 50,   d: "Edição de bolso, para consulta rápida." },

    { c: "casa",   i: "couch",             n: "Uma parte do sofá",                   p: 700,  d: "Aquele em que cabem os dois deitados." },
    { c: "casa",   i: "knife",             n: "Jogo de panelas",                     p: 500,  d: "Agora só falta alguém que cozinhe." },
    { c: "casa",   i: "fan",               n: "Airfryer",                            p: 450,  d: "Na prática, quem vai cozinhar é ela." },
    { c: "casa",   i: "coffee-bean",       n: "Cafeteira",                           p: 380,  d: "Ninguém conversa nesta casa antes do primeiro café." },
    { c: "casa",   i: "moon-stars",        n: "Jogo de cama de hotel",               p: 320,  d: "Para brigar por um cobertor de qualidade." },
    { c: "casa",   i: "toolbox",           n: "Caixa de ferramentas",                p: 200,  d: "Para montar o móvel e sobrarem só três parafusos." },
    { c: "casa",   i: "lightbulb",         n: "A primeira conta de luz",             p: 180,  d: "O momento em que a vida adulta começa de verdade." },
    { c: "casa",   i: "wifi-high",         n: "1 mês de internet",                   p: 110,  d: "Amor é importante. Wi-Fi também." },

    { c: "dois",   i: "television-simple", n: "1 ano de streaming",                  p: 480,  d: "Quem assistir a um episódio sozinho perde o direito." },
    { c: "dois",   i: "tree-evergreen",    n: "Nosso primeiro Natal",                p: 260,  d: "Árvore, pisca-pisca e a estrela torta lá em cima." },
    { c: "dois",   i: "chats-circle",      n: "Uma DR com profissional",             p: 250,  d: "Preventiva, como revisão de carro." },
    { c: "dois",   i: "paw-print",         n: "Fundo para o futuro pet",             p: 230,  d: "O nome ainda está em negociação." },
    { c: "dois",   i: "ticket",            n: "Cinema com pipoca grande",            p: 110,  d: "A pipoca custa mais que o filme, a gente sabe." },

    { c: "zoeira", i: "receipt",           n: "Um boleto surpresa",                  p: 130,  d: "A gente sorteia um da pilha e paga em sua homenagem." },
    { c: "zoeira", i: "cake",              n: "A primeira fatia do bolo",            p: 120,  d: "Antes da foto, se você for rápido." },
    { c: "zoeira", i: "vinyl-record",      n: "Pedir uma música ao DJ",              p: 80,   d: "Sujeito à aprovação da noiva." },
    { c: "zoeira", i: "flower",            n: "Não precisar pegar o buquê",          p: 50,   d: "Fique sentado em paz. Ninguém vai puxar você." },
    { c: "zoeira", i: "camera",            n: "Selfie VIP com os noivos",            p: 40,   d: "Fura a fila, com direito a três tentativas." },
    { c: "zoeira", i: "gift",              n: "Valor do coração",                    p: 0,    d: "Você escolhe quanto. O abraço é o mesmo." }
  ]
};
