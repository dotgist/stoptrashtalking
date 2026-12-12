import type { Dictionary } from "../types";

const pt: Dictionary = {
  meta: {
    homeTitle: "stoptrashtalking — competitivo, não cruel",
    homeDescription:
      "Um pequeno manifesto por lobbies melhores. GG significa boa partida, não “aprende a jogar”. Jogue a sério, continue decente.",
    serverTitle: "Para servidores do Discord — stoptrashtalking",
    serverDescription:
      "Viu este link no canal de informações de um servidor? Veja o que isso significa, como se encaixar e como transformar seu servidor em uma zona sem trash talk.",
  },
  common: {
    skip: "Ir para o conteúdo",
    menu: "Menu",
    close: "Fechar",
    language: "Idioma",
    themeToLight: "Mudar para o modo claro",
    themeToDark: "Mudar para o modo escuro",
    copy: "Copiar",
    copied: "Copiado",
    copyFailed: "Falha ao copiar",
    backHome: "Voltar ao início",
    availableIn: "Disponível em",
    backToTop: "Voltar ao topo",
    newTab: "abre em uma nova aba",
  },
  nav: {
    why: "Por quê",
    examples: "Exemplos",
    faq: "FAQ",
    servers: "Guia do servidor",
    cta: "Adicionar ao servidor",
  },
  home: {
    hero: {
      eyebrow: "um pequeno manifesto por lobbies melhores",
      titleTop: "stop",
      titleWord: "trashtalking",
      titleEnd: ".",
      lead:
        "GG significa boa partida. Não “aprende a jogar”. Atrás de cada nick existe uma pessoa que veio se divertir, igual a você.",
      body:
        "Sem sermão. Sem rastreamento. Só uma regra que faria bem a todo mundo: seja competitivo, não cruel.",
      primary: "Por que importa",
      secondary: "Tenho um servidor",
      scroll: "role — fica melhor",
      badgeA: "zero ofensas",
      badgeB: "zero desculpas",
      stats: [
        { value: "01", label: "regra: seja decente" },
        { value: "0", label: "ofensas necessárias" },
        { value: "07", label: "idiomas" },
        { value: "GG>EZ", label: "o único placar" },
      ],
    },
    ticker: {
      label: "coisas que podemos aposentar em 2026:",
      words: [
        "ez",
        "treina mais",
        "você é ruim",
        "desinstala",
        "skill issue",
        "chora mais",
        "noob",
        "vai tocar grama",
      ],
    },
    why: {
      eyebrow: "01 — o ponto",
      title: "Nunca é só um jogo.",
      lead:
        "Para alguém do outro lado da tela, essa pode ser a única partida que sobrou no dia. O único lugar onde essa pessoa se sentiu parte de algo.",
      body:
        "O trash talk costuma se esconder atrás da palavra “zoação”. Mas zoação precisa de duas pessoas rindo. Quando uma fica em silêncio, sai ou para de jogar, nunca foi zoação — foi um momento ruim com plateia.",
      quote:
        "“GG” leva dois segundos. Uma mágoa pode acompanhar alguém por semanas.",
      cards: [
        {
          k: "01",
          title: "Palavras ficam.",
          body:
            "Você vai esquecer o placar. Alguém vai lembrar de como você fez essa pessoa se sentir.",
        },
        {
          k: "02",
          title: "Habilidade não é licença.",
          body:
            "Ser bom em um jogo não te dá o direito de ser cruel nele.",
        },
        {
          k: "03",
          title: "Todo lobby é a fuga de alguém.",
          body:
            "Para algumas pessoas, essa é a melhor parte do dia. Não seja a pior.",
        },
      ],
    },
    examples: {
      eyebrow: "02 — dois finais",
      title: "Mesmo lobby. Outro gosto.",
      lead:
        "O que fica depois da partida raramente é o placar. É a sensação.",
      dontTitle: "Não faça isso",
      dontNote:
        "Uma vitória continua sendo uma vitória. Jogar uma ofensa em cima só diminui o lobby.",
      doTitle: "Tente isso",
      doNote:
        "A mesma confiança, a mesma vontade de vencer — sem danos colaterais.",
      dontChat: [
        { name: "Mia", avatar: "M", time: "21:04", text: "que tiro!!" },
        {
          name: "Leo",
          avatar: "L",
          time: "21:04",
          text: "sorte. você é ruim",
          tone: "bad",
        },
        { name: "Mia", avatar: "M", time: "21:05", text: "…" },
        { name: "Leo", avatar: "L", time: "21:05", text: "ez", tone: "bad" },
      ],
      doChat: [
        { name: "Mia", avatar: "M", time: "21:04", text: "que tiro!!" },
        { name: "Leo", avatar: "L", time: "21:04", text: "valeu! gg", tone: "calm" },
        { name: "Mia", avatar: "M", time: "21:05", text: "gg wp. revanche?" },
        { name: "Leo", avatar: "L", time: "21:05", text: "sempre.", tone: "calm" },
      ],
      channel: "# geral",
      live: "ao vivo",
    },
    swaps: {
      eyebrow: "03 — a troca",
      title: "Mesma ideia. Palavras melhores.",
      lead:
        "Você não precisa virar poeta. Só mire na jogada, não na pessoa.",
      note:
        "Continua competitivo. Continua tentando vencer. Só não tenta machucar.",
      rows: [
        { bad: "ez", good: "gg" },
        { bad: "você é muito ruim", good: "quase" },
        { bad: "desinstala", good: "revanche?" },
        { bad: "skill issue", good: "boa jogada" },
        { bad: "chora mais", good: "tudo bem?" },
      ],
    },
    serverTeaser: {
      eyebrow: "04 — discord",
      title: "A energia do seu servidor é uma escolha.",
      body:
        "Coloque este link em #rules ou #welcome. É uma forma silenciosa de dizer: aqui a gente joga para se divertir, e trash talk não faz parte do pacote.",
      button: "Abrir o guia do servidor",
      note: "Sem cadastro. Sem rastreamento. Só um link.",
    },
    faq: {
      eyebrow: "05 — perguntas justas",
      title: "Perguntas justas.",
      items: [
        {
          q: "Trash talk não faz parte dos jogos?",
          a: "Faz parte de algumas culturas gamer — normalmente das que as pessoas abandonam. Competição não precisa de crueldade. Dá para ser intenso, focado e ainda decente no chat.",
        },
        {
          q: "E se alguém fizer trash talk comigo primeiro?",
          a: "Você não deve uma briga a ninguém. Silencie, denuncie ou saia. Responder raramente conserta a outra pessoa e quase sempre estraga o seu humor. Proteja a sua paz e vá ganhar a próxima.",
        },
        {
          q: "Onde fica a linha exatamente?",
          a: "Se todo mundo está rindo, pode ser zoação. Se alguém fica quieto, pede para parar, ou você começa a atacar quem a pessoa é em vez de como joga — deixou de ser piada.",
        },
        {
          q: "E os servidores do Discord?",
          a: "As regras do servidor definem o tom mais do que qualquer mensagem. Coloque a expectativa por escrito, aplique de forma justa e dê às pessoas um jeito fácil de denunciar. O guia do servidor cobre o resto.",
        },
        {
          q: "Este site rastreia você?",
          a: "Não. Sem contas, sem cookies de anúncios, sem analytics te seguindo. É uma página estática com um pedido simples.",
        },
      ],
    },
    cta: {
      eyebrow: "uma regra",
      title: "Competitivo, não cruel.",
      body:
        "Cole este link onde os novos membros realmente olham. Um pequeno empurrão que diz muito sobre o servidor que você quer construir.",
      copy: "Copiar o link",
      copied: "Copiado. Seja legal.",
      button: "Guia do servidor",
    },
    footer: {
      statement:
        "Meio sério, totalmente sincero. Se alguém te mandou isso depois de uma partida, respire — e repasse.",
      disclaimer:
        "Sem vínculo com qualquer jogo ou plataforma. Só um site pequeno com um pedido grande.",
      made: "Feito por lobbies melhores. Sem cookies. Sem rastreamento.",
      openSource: "Este site é open source.",
      openSourceCta: "Ver o código",
      madeBy: "Feito por {name} com ♥",
    },
  },
  server: {
    hero: {
      eyebrow: "a página do servidor",
      titleTop: "nada de",
      titleWord: "trash talk",
      titleEnd: ".",
      lead:
        "Se você encontrou este link no canal de informações de um servidor, é um aviso: aqui existe um limite para o trash talk. Isso é bom. Veja como se encaixar.",
      badgeA: "respeite a regra",
      badgeB: "gg > ez",
      primary: "Para membros",
      secondary: "Para donos de servidor",
      cardTitle: "Mensagem fixada",
      cardBody:
        "Jogue limpo. Trash talk não faz parte do jogo aqui. → stoptrashtalking.org/server",
      cardMeta: "#regras · fixada",
      cardWarning: "zona sem trash talk",
    },
    ticker: [
      "atenção",
      "nada de trash talk",
      "leia o ambiente",
      "competitivo, não cruel",
    ],
    signal: {
      eyebrow: "01 — o que isso significa",
      title: "O link é o sinal.",
      lead:
        "Não conseguimos ver qual servidor te enviou — e esse é o ponto. Um link assim é escolhido por quem administra o lugar. Significa que querem um espaço onde todos possam jogar sem serem derrubados.",
      note: "Se você veio apenas para trollar, este não é o lugar.",
      cards: [
        {
          title: "Veja como um elogio.",
          body:
            "Alguém se importou o suficiente para criar um padrão. Isso é mais raro do que deveria.",
        },
        {
          title: "A régua aqui é mais alta.",
          body:
            "Trash talk, ofensas e ataques pessoais não são “piadas” neste servidor.",
        },
        {
          title: "Você pode continuar competindo.",
          body:
            "Ninguém quer que você pare de tentar. Só pare de mirar na pessoa.",
        },
      ],
    },
    members: {
      eyebrow: "02 — se você é membro",
      title: "Como ser bem-vindo aqui.",
      lead: "Quatro coisas pequenas que cobrem quase tudo.",
      items: [
        {
          title: "Leia as regras fixadas.",
          body:
            "Normalmente este link vem junto de uma regra contra assédio, ofensas ou humilhação direcionada. Não é letra miúda.",
        },
        {
          title: "Mantenha o foco na jogada.",
          body:
            "“Que flick insano” é exaltação. “Você é ruim” é outra coisa.",
        },
        {
          title: "Perceba quando deixa de ser engraçado.",
          body:
            "Se alguém fica quieto ou pede para parar, pare. Sem continuar, sem “era brincadeira”.",
        },
        {
          title: "Denuncie em vez de escalar.",
          body:
            "Prints vencem discussões. A equipe não pode agir sobre o que não vê.",
        },
      ],
    },
    owners: {
      eyebrow: "03 — se você administra o servidor",
      title: "Deixe a regra visível.",
      lead:
        "Padrões funcionam quando as pessoas os veem antes de postar.",
      steps: [
        {
          title: "Fixe onde novos membros olham.",
          body:
            "#welcome, #rules, #server-info — onde o primeiro clique cai.",
        },
        {
          title: "Combine com palavras claras.",
          body:
            "Sem ofensas. Sem assédio direcionado. Sem “piadas” depois de um pedido de parada.",
        },
        {
          title: "Aplique de forma igual.",
          body:
            "Moderação que protege só os veteranos não é moderação.",
        },
        {
          title: "Dê espaço para as pessoas falarem.",
          body:
            "Um canal privado de denúncias e moderadores que ouvem fazem mais do que um aviso no chat.",
        },
      ],
    },
    embed: {
      eyebrow: "04 — copiar e colar",
      title: "Anuncie com um webhook.",
      lead:
        "Cole a URL do webhook do Discord para postar o anúncio diretamente no seu servidor — em #rules, #welcome ou onde os novos membros olham.",
      snippet:
        "**Jogue limpo.** Trash talk não faz parte do jogo aqui. Antes de entrar na fila, leia isto: https://stoptrashtalking.org/server",
      copy: "Copiar a mensagem",
      copied: "Copiado. Fixe à vontade.",
      hint: "Markdown incluído. O link abre esta página em inglês; os membros podem trocar de idioma no menu.",
      webhookUrlLabel: "URL do webhook do Discord",
      webhookUrlPlaceholder: "https://discord.com/api/webhooks/…",
      serverNameLabel: "Nome do servidor (opcional)",
      serverNamePlaceholder: "ex.: O Bom Lobby",
      send: "Enviar para o Discord",
      sending: "Enviando…",
      sent: "Enviado. Bem-vindo à zona sem trash talk.",
      failed: "Não foi possível enviar a mensagem. Confira a URL do webhook.",
      invalid: "Cole uma URL de webhook do Discord válida.",
      preview: "Sua mensagem",
      defaultServer: "Este servidor",
      message:
        "**{server}** agora usa **stoptrashtalking.org**.\n\nSem trash talk aqui — seja competitivo, não cruel. Leia as regras antes da primeira partida: {url}\n\nGG > EZ",
    },
    disclaimer: {
      title: "Uma nota pequena e honesta",
      body:
        "Esta página não consegue detectar nem identificar seu servidor, e não coletamos esses dados. O sinal é o próprio link — alguém escolheu colocar isso na sua frente. Se esse alguém é você, obrigado por elevar a régua.",
    },
    cta: {
      title: "Lobbies melhores começam aqui.",
      body: "Leia o manifesto e repasse.",
      home: "Voltar ao manifesto",
      copy: "Copiar link do servidor",
      copied: "Copiado. Eleve a régua.",
    },
  },
};

export default pt;
