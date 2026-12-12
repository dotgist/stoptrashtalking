import type { Dictionary } from "../types";

const fr: Dictionary = {
  meta: {
    homeTitle: "stoptrashtalking — compétitif, pas cruel",
    homeDescription:
      "Un petit manifeste pour de meilleurs lobbies. GG veut dire good game, pas « get good ». Joue à fond, reste correct.",
    serverTitle: "Pour les serveurs Discord — stoptrashtalking",
    serverDescription:
      "Tu as vu ce lien dans le canal d'infos d'un serveur ? Voici ce que ça signifie, comment t'y intégrer et comment faire de ton serveur une zone sans trash talk.",
  },
  common: {
    skip: "Aller au contenu",
    menu: "Menu",
    close: "Fermer",
    language: "Langue",
    themeToLight: "Passer en mode clair",
    themeToDark: "Passer en mode sombre",
    copy: "Copier",
    copied: "Copié",
    copyFailed: "Échec de la copie",
    backHome: "Retour à l'accueil",
    availableIn: "Disponible en",
    backToTop: "Retour en haut",
    newTab: "s'ouvre dans un nouvel onglet",
  },
  nav: {
    why: "Pourquoi",
    examples: "Exemples",
    faq: "FAQ",
    servers: "Guide serveur",
    cta: "Ajouter à ton serveur",
  },
  home: {
    hero: {
      eyebrow: "un petit manifeste pour de meilleurs lobbies",
      titleTop: "stop",
      titleWord: "trashtalking",
      titleEnd: ".",
      lead:
        "GG veut dire good game, pas « get good ». Derrière chaque pseudo, il y a une personne venue s'amuser, comme toi.",
      body:
        "Pas de leçon. Pas de pistage. Une seule règle : sois compétitif, pas cruel.",
      primary: "Pourquoi c'est important",
      secondary: "J'ai un serveur",
      scroll: "descends — ça s'améliore",
      badgeA: "zéro insulte",
      badgeB: "zéro excuse",
      stats: [
        { value: "01", label: "règle : rester décent" },
        { value: "0", label: "insultes nécessaires" },
        { value: "07", label: "langues" },
        { value: "GG>EZ", label: "le seul score" },
      ],
    },
    ticker: {
      label: "ce qu'on peut laisser en 2026 :",
      words: [
        "ez",
        "apprends à jouer",
        "t'es nul",
        "désinstalle",
        "skill issue",
        "pleure",
        "noob",
        "va toucher de l'herbe",
      ],
    },
    why: {
      eyebrow: "01 — l'essentiel",
      title: "Ce n'est jamais juste un jeu.",
      lead:
        "Pour quelqu'un de l'autre côté de l'écran, c'est peut-être la seule partie qu'il avait le temps de faire aujourd'hui. Le seul endroit où il se sentait à sa place.",
      body:
        "Le trash talk se cache souvent derrière le mot « taquinerie ». Mais une taquinerie, ça demande deux personnes qui rient. Quand l'autre se tait, se déconnecte ou arrête de jouer, ce n'était pas de la taquinerie — c'était un mauvais moment avec un public.",
      quote:
        "« GG » prend deux secondes. Une rancune peut suivre quelqu'un pendant des semaines.",
      cards: [
        {
          k: "01",
          title: "Les mots restent.",
          body:
            "Tu oublieras le score. Quelqu'un se souviendra de ce que tu lui as fait ressentir.",
        },
        {
          k: "02",
          title: "Le talent n'est pas un permis.",
          body:
            "Être bon à un jeu ne te donne pas le droit d'être cruel dedans.",
        },
        {
          k: "03",
          title: "Chaque lobby est l'échappatoire de quelqu'un.",
          body:
            "Pour certaines personnes, c'est le meilleur moment de la journée. N'en sois pas le pire.",
        },
      ],
    },
    examples: {
      eyebrow: "02 — deux fins",
      title: "Même lobby. Arrière-goût différent.",
      lead:
        "Après une partie, ce qui reste, c'est rarement le score. C'est la sensation.",
      dontTitle: "Ne fais pas ça",
      dontNote:
        "Une victoire reste une victoire. Y ajouter une insulte ne fait que réduire le lobby.",
      doTitle: "Essaie plutôt ça",
      doNote:
        "La même confiance, la même envie de gagner — sans dégâts collatéraux.",
      dontChat: [
        { name: "Mia", avatar: "M", time: "21:04", text: "joli tir !!" },
        {
          name: "Leo",
          avatar: "L",
          time: "21:04",
          text: "chance. t'es nul",
          tone: "bad",
        },
        { name: "Mia", avatar: "M", time: "21:05", text: "…" },
        { name: "Leo", avatar: "L", time: "21:05", text: "ez", tone: "bad" },
      ],
      doChat: [
        { name: "Mia", avatar: "M", time: "21:04", text: "joli tir !!" },
        { name: "Leo", avatar: "L", time: "21:04", text: "merci ! gg", tone: "calm" },
        { name: "Mia", avatar: "M", time: "21:05", text: "gg wp. revanche ?" },
        { name: "Leo", avatar: "L", time: "21:05", text: "quand tu veux.", tone: "calm" },
      ],
      channel: "# général",
      live: "en direct",
    },
    swaps: {
      eyebrow: "03 — le remplacement",
      title: "Même idée. Meilleurs mots.",
      lead:
        "Pas besoin de devenir poète. Vise le jeu, pas la personne.",
      note:
        "Toujours compétitif. Toujours envie de gagner. Juste pas envie de blesser.",
      rows: [
        { bad: "ez", good: "gg" },
        { bad: "t'es vraiment nul", good: "bien joué" },
        { bad: "désinstalle", good: "revanche ?" },
        { bad: "skill issue", good: "beau move" },
        { bad: "pleure", good: "tout va bien ?" },
      ],
    },
    serverTeaser: {
      eyebrow: "04 — discord",
      title: "L'ambiance de ton serveur, c'est un choix.",
      body:
        "Poste ce lien dans #rules ou #welcome. Une façon discrète de dire : ici, on joue pour s'amuser, et le trash talk n'en fait pas partie.",
      button: "Ouvrir le guide serveur",
      note: "Pas d'inscription. Pas de pistage. Juste un lien.",
    },
    faq: {
      eyebrow: "05 — questions honnêtes",
      title: "Questions honnêtes.",
      items: [
        {
          q: "Le trash talk ne fait pas partie du jeu ?",
          a: "Il fait partie de certaines cultures gaming — souvent celles que les gens quittent. La compétition n'a pas besoin de cruauté. On peut être intense, concentré, et rester correct dans le chat.",
        },
        {
          q: "Et si quelqu'un commence ?",
          a: "Tu ne dois une bagarre à personne. Mute, signale ou déconnecte-toi. Répondre règle rarement l'autre personne et gâche souvent ton humeur. Protège ta paix, puis gagne la suivante.",
        },
        {
          q: "La limite est où exactement ?",
          a: "Si tout le monde rit, c'est peut-être de la taquinerie. Si quelqu'un se tait, te demande d'arrêter, ou que tu t'attaques à qui il est plutôt qu'à comment il joue — ce n'est plus une blague.",
        },
        {
          q: "Et les serveurs Discord ?",
          a: "Les règles du serveur donnent le ton plus que n'importe quel message. Écris l'attente noir sur blanc, applique-la équitablement et donne un moyen simple de signaler. Le guide serveur s'occupe du reste.",
        },
        {
          q: "Ce site me piste ?",
          a: "Non. Pas de compte, pas de cookies publicitaires, pas d'analytics qui te suivent. C'est une page statique avec une simple demande.",
        },
      ],
    },
    cta: {
      eyebrow: "une règle",
      title: "Compétitif, pas cruel.",
      body:
        "Colle ce lien là où les nouveaux membres regardent vraiment. Un petit geste qui dit beaucoup sur le serveur que tu veux construire.",
      copy: "Copier le lien",
      copied: "Copié. Sois sympa.",
      button: "Guide serveur",
    },
    footer: {
      statement:
        "À moitié sérieux, totalement sincère. Si quelqu'un t'a envoyé ça après une partie, respire — puis transmets-le.",
      disclaimer:
        "Sans affiliation avec un jeu ou une plateforme. Juste un petit site avec une grande demande.",
      made: "Fait pour de meilleurs lobbies. Pas de cookies. Pas de pistage.",
      openSource: "Ce site est open source.",
      openSourceCta: "Voir le code",
      madeBy: "Fait par {name} avec ♥",
    },
  },
  server: {
    hero: {
      eyebrow: "la page serveur",
      titleTop: "zéro",
      titleWord: "trash talk",
      titleEnd: ".",
      lead:
        "Si tu as trouvé ce lien dans le canal d'infos d'un serveur, c'est un avertissement : ici, une limite est posée contre le trash talk. C'est une bonne chose. Voici comment t'y intégrer.",
      badgeA: "respecte la règle",
      badgeB: "gg > ez",
      primary: "Pour les membres",
      secondary: "Pour les proprios de serveur",
      cardTitle: "Message épinglé",
      cardBody:
        "Joue fair-play. Le trash talk ne fait pas partie du jeu ici. → stoptrashtalking.org/server",
      cardMeta: "#règles · épinglé",
      cardWarning: "zone sans trash talk",
    },
    ticker: [
      "attention",
      "zéro trash talk",
      "lis l'ambiance",
      "compétitif, pas cruel",
    ],
    signal: {
      eyebrow: "01 — ce que ça signifie",
      title: "Le lien est le signal.",
      lead:
        "On ne peut pas voir quel serveur t'a envoyé — et c'est justement le but. Un lien comme celui-ci est choisi par les gens qui gèrent l'endroit. Ils veulent un espace où chacun peut jouer sans être démoli.",
      note: "Si tu es juste là pour troller, ce n'est pas la bonne salle.",
      cards: [
        {
          title: "Prends-le comme un compliment.",
          body:
            "Quelqu'un a pris le temps de poser un standard. C'est plus rare que ça ne devrait l'être.",
        },
        {
          title: "La barre est plus haute ici.",
          body:
            "Le trash talk, les insultes et les attaques personnelles ne sont pas des « blagues » sur ce serveur.",
        },
        {
          title: "Tu peux continuer à jouer à fond.",
          body:
            "Personne ne te demande d'arrêter d'essayer. Arrête juste de viser la personne.",
        },
      ],
    },
    members: {
      eyebrow: "02 — si tu es membre",
      title: "Comment être bienvenu ici.",
      lead: "Quatre petites choses qui couvrent l'essentiel.",
      items: [
        {
          title: "Lis les règles épinglées.",
          body:
            "Ce lien accompagne souvent une règle contre le harcèlement, les insultes ou les humiliations ciblées. Ce n'est pas du petit texte.",
        },
        {
          title: "Reste sur le jeu.",
          body:
            "« Ce flick était dingue » est un compliment. « T'es nul » est autre chose.",
        },
        {
          title: "Remarque quand ça cesse d'être drôle.",
          body:
            "Si quelqu'un se tait ou demande d'arrêter, arrête. Pas de relance, pas de « c'était une blague ».",
        },
        {
          title: "Signale au lieu d'envenimer.",
          body:
            "Les captures d'écran valent mieux que les débats. Le staff ne peut pas agir sur ce qu'il ne voit pas.",
        },
      ],
    },
    owners: {
      eyebrow: "03 — si tu gères le serveur",
      title: "Rends la règle visible.",
      lead:
        "Les standards fonctionnent quand on les voit avant de poster.",
      steps: [
        {
          title: "Épingle-la là où les nouveaux regardent.",
          body:
            "#welcome, #rules, #server-info — là où tombe le premier clic.",
        },
        {
          title: "Accompagne-la de mots clairs.",
          body:
            "Pas d'insultes. Pas de harcèlement ciblé. Pas de « blagues » après un « stop ».",
        },
        {
          title: "Applique-la équitablement.",
          body:
            "Une modération qui ne protège que les habitués n'est pas une modération.",
        },
        {
          title: "Donne un moyen de parler.",
          body:
            "Un canal de signalement privé et des modos qui écoutent font plus qu'un avertissement dans le chat.",
        },
      ],
    },
    embed: {
      eyebrow: "04 — copier-coller",
      title: "Annonce-le avec un webhook.",
      lead:
        "Colle l'URL de ton webhook Discord pour publier l'annonce directement sur ton serveur — dans #rules, #welcome ou partout où les nouveaux membres regardent.",
      snippet:
        "**Joue fair-play.** Le trash talk ne fait pas partie du jeu ici. Avant de lancer une partie, lis ceci : https://stoptrashtalking.org/server",
      copy: "Copier le message",
      copied: "Copié. À épingler.",
      hint: "Markdown inclus. Le lien ouvre cette page en anglais ; les membres peuvent changer de langue depuis le menu.",
      webhookUrlLabel: "URL du webhook Discord",
      webhookUrlPlaceholder: "https://discord.com/api/webhooks/…",
      serverNameLabel: "Nom du serveur (optionnel)",
      serverNamePlaceholder: "ex. : Le Bon Lobby",
      send: "Envoyer sur Discord",
      sending: "Envoi…",
      sent: "Envoyé. Bienvenue dans la zone sans trash talk.",
      failed: "Impossible d'envoyer le message. Vérifie l'URL du webhook.",
      invalid: "Colle une URL de webhook Discord valide.",
      preview: "Ton message",
      defaultServer: "Ce serveur",
      message:
        "**{server}** utilise maintenant **stoptrashtalking.org**.\n\nPas de trash talk ici — sois compétitif, pas cruel. Lis les règles avant ta première partie : {url}\n\nGG > EZ",
    },
    disclaimer: {
      title: "Une petite note honnête",
      body:
        "Cette page ne peut ni détecter ni identifier ton serveur, et nous ne collectons pas ces données. Le signal, c'est le lien lui-même — quelqu'un a choisi de le mettre devant toi. Si ce quelqu'un, c'est toi, merci de relever la barre.",
    },
    cta: {
      title: "De meilleurs lobbies commencent ici.",
      body: "Lis le manifeste, puis transmets-le.",
      home: "Retour au manifeste",
      copy: "Copier le lien du serveur",
      copied: "Copié. Relève la barre.",
    },
  },
};

export default fr;
