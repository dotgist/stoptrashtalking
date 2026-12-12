import type { Dictionary } from "../types";

const de: Dictionary = {
  meta: {
    homeTitle: "stoptrashtalking — ehrgeizig, nicht gemein",
    homeDescription:
      "Ein kleines Manifest für bessere Lobbys. GG heißt good game, nicht „get good“. Spiel hart, bleib anständig.",
    serverTitle: "Für Discord-Server — stoptrashtalking",
    serverDescription:
      "Diesen Link im Info-Kanal eines Servers gesehen? Hier steht, was das bedeutet, wie du dich einfügst und wie dein Server zur No-Trashtalking-Zone wird.",
  },
  common: {
    skip: "Zum Inhalt springen",
    menu: "Menü",
    close: "Schließen",
    language: "Sprache",
    themeToLight: "Zum hellen Modus wechseln",
    themeToDark: "Zum dunklen Modus wechseln",
    copy: "Kopieren",
    copied: "Kopiert",
    copyFailed: "Kopieren fehlgeschlagen",
    backHome: "Zur Startseite",
    availableIn: "Verfügbar auf",
    backToTop: "Nach oben",
    newTab: "öffnet in einem neuen Tab",
  },
  nav: {
    why: "Warum",
    examples: "Beispiele",
    faq: "FAQ",
    servers: "Server-Guide",
    cta: "Auf deinem Server",
  },
  home: {
    hero: {
      eyebrow: "ein kleines Manifest für bessere Lobbys",
      titleTop: "stop",
      titleWord: "trashtalking",
      titleEnd: ".",
      lead:
        "GG bedeutet good game – nicht „get good“. Hinter jedem Usernamen steckt ein Mensch, der wie du hier ist, um Spaß zu haben.",
      body:
        "Keine Predigt. Kein Tracking. Nur eine Regel, die uns allen guttut: ehrgeizig, nicht gemein.",
      primary: "Warum es zählt",
      secondary: "Ich leite einen Server",
      scroll: "scrollen — es wird schöner",
      badgeA: "null Beleidigungen",
      badgeB: "null Ausreden",
      stats: [
        { value: "01", label: "Regel: anständig bleiben" },
        { value: "0", label: "nötige Beleidigungen" },
        { value: "07", label: "Sprachen" },
        { value: "GG>EZ", label: "der einzige Spielstand" },
      ],
    },
    ticker: {
      label: "Was wir 2026 getrost zurücklassen können:",
      words: [
        "ez",
        "lern spielen",
        "du bist Müll",
        "deinstallier",
        "skill issue",
        "heul mehr",
        "noob",
        "fass Gras an",
      ],
    },
    why: {
      eyebrow: "01 — der Punkt",
      title: "Es ist nie nur ein Spiel.",
      lead:
        "Für jemanden auf der anderen Seite des Bildschirms ist das vielleicht die einzige Runde, für die heute Zeit war. Der einzige Ort, an dem sich diese Person dazugehörig fühlte.",
      body:
        "Trashtalking versteckt sich gern hinter dem Wort „Banter“. Aber Banter braucht zwei, die lachen. Wenn eine Person still wird, ausloggt oder nicht mehr queue't, war es nie Banter – es war eine schlechte Zeit mit Publikum.",
      quote:
        "„GG“ dauert zwei Sekunden. Ein Groll kann jemanden wochenlang begleiten.",
      cards: [
        {
          k: "01",
          title: "Worte bleiben.",
          body:
            "Du vergisst den Spielstand. Jemand erinnert sich daran, wie du dich angefühlt hast.",
        },
        {
          k: "02",
          title: "Können ist keine Lizenz.",
          body:
            "Gut in einem Spiel zu sein gibt dir nicht das Recht, darin gemein zu sein.",
        },
        {
          k: "03",
          title: "Jede Lobby ist für jemanden eine Auszeit.",
          body:
            "Für manche ist das der beste Teil des Tages. Sei nicht der schlechteste.",
        },
      ],
    },
    examples: {
      eyebrow: "02 — zwei Ausgänge",
      title: "Gleiche Lobby. Anderer Nachgeschmack.",
      lead:
        "Was nach einer Runde bleibt, ist selten das Ergebnis. Es ist das Gefühl.",
      dontTitle: "Mach das nicht",
      dontNote:
        "Ein Sieg bleibt ein Sieg. Eine Beleidigung obendrauf macht die Lobby nur kleiner.",
      doTitle: "Versuch es stattdessen so",
      doNote:
        "Gleiches Selbstvertrauen, gleicher Ehrgeiz – ohne Kollateralschaden.",
      dontChat: [
        { name: "Mia", avatar: "M", time: "21:04", text: "starker Schuss!!" },
        {
          name: "Leo",
          avatar: "L",
          time: "21:04",
          text: "Glück. du bist Müll",
          tone: "bad",
        },
        { name: "Mia", avatar: "M", time: "21:05", text: "…" },
        { name: "Leo", avatar: "L", time: "21:05", text: "ez", tone: "bad" },
      ],
      doChat: [
        { name: "Mia", avatar: "M", time: "21:04", text: "starker Schuss!!" },
        { name: "Leo", avatar: "L", time: "21:04", text: "danke! gg", tone: "calm" },
        { name: "Mia", avatar: "M", time: "21:05", text: "gg wp. Revanche?" },
        { name: "Leo", avatar: "L", time: "21:05", text: "jederzeit.", tone: "calm" },
      ],
      channel: "# allgemein",
      live: "live",
    },
    swaps: {
      eyebrow: "03 — der Tausch",
      title: "Gleicher Gedanke. Bessere Worte.",
      lead:
        "Du musst kein Dichter werden. Ziel auf das Spiel, nicht auf die Person.",
      note:
        "Weiter kompetitiv. Weiter auf Sieg. Nur nicht auf Verletzung.",
      rows: [
        { bad: "ez", good: "gg" },
        { bad: "du bist so schlecht", good: "knapp" },
        { bad: "deinstallier", good: "Revanche?" },
        { bad: "skill issue", good: "starker Move" },
        { bad: "heul doch", good: "alles gut?" },
      ],
    },
    serverTeaser: {
      eyebrow: "04 — discord",
      title: "Der Vibe deines Servers ist eine Entscheidung.",
      body:
        "Poste diesen Link in #rules oder #welcome. Eine leise Art zu sagen: Wir spielen hier zum Spaß, und Trashtalking gehört nicht dazu.",
      button: "Zum Server-Guide",
      note: "Keine Anmeldung. Kein Tracking. Nur ein Link.",
    },
    faq: {
      eyebrow: "05 — faire Fragen",
      title: "Faire Fragen.",
      items: [
        {
          q: "Gehört Trashtalking nicht einfach zum Gaming?",
          a: "Zu manchen Gaming-Kulturen schon – meistens zu denen, die Leute verlassen. Wettbewerb braucht keine Grausamkeit. Du kannst intensiv und fokussiert sein und trotzdem anständig im Chat.",
        },
        {
          q: "Was, wenn jemand zuerst trashtalkt?",
          a: "Du schuldest niemandem einen Streit. Mute, melde oder logg aus. Antworten ändert selten die andere Person und meistens nur deine Laune. Schütz deine Ruhe, dann gewinn die nächste Runde.",
        },
        {
          q: "Wo genau ist die Grenze?",
          a: "Wenn alle lachen, ist es vielleicht Banter. Wenn jemand still wird, dich bittet aufzuhören, oder du anfängst, die Person statt ihr Spiel anzugreifen – dann ist es kein Witz mehr.",
        },
        {
          q: "Und Discord-Server?",
          a: "Serverregeln bestimmen den Ton stärker als eine einzelne Nachricht. Schreib die Erwartung auf, setz sie fair durch und gib Leuten einen einfachen Weg zu melden. Der Server-Guide deckt den Rest ab.",
        },
        {
          q: "Trackt diese Seite mich?",
          a: "Nein. Keine Accounts, keine Werbe-Cookies, kein Analytics, das dir folgt. Das ist eine statische Seite mit einer einfachen Bitte.",
        },
      ],
    },
    cta: {
      eyebrow: "eine Regel",
      title: "Ehrgeizig, nicht gemein.",
      body:
        "Poste diesen Link dort, wo neue Mitglieder wirklich hinsehen. Ein kleiner Anstoß, der viel über deinen Server sagt.",
      copy: "Link kopieren",
      copied: "Kopiert. Sei nett.",
      button: "Server-Guide",
    },
    footer: {
      statement:
        "Halb ernst, ganz ehrlich. Wenn dir das nach einer Runde jemand geschickt hat: atme durch – und gib es weiter.",
      disclaimer:
        "Mit keinem Spiel und keiner Plattform verbunden. Nur eine kleine Seite mit einer großen Bitte.",
      made: "Gebaut für bessere Lobbys. Keine Cookies. Kein Tracking.",
      openSource: "Diese Seite ist Open Source.",
      openSourceCta: "Quellcode ansehen",
      madeBy: "Mit ♥ von {name}",
    },
  },
  server: {
    hero: {
      eyebrow: "die Server-Seite",
      titleTop: "kein",
      titleWord: "Trashtalking",
      titleEnd: ".",
      lead:
        "Wenn du diesen Link im Info-Kanal eines Servers siehst, ist das ein Zeichen: Hier wird eine Grenze bei Trashtalking gezogen. Das ist gut. So passt du rein.",
      badgeA: "Regel respektieren",
      badgeB: "gg > ez",
      primary: "Für Mitglieder",
      secondary: "Für Server-Owner",
      cardTitle: "Angepinnte Nachricht",
      cardBody:
        "Benimm dich. Trashtalking gehört hier nicht zum Spiel. → stoptrashtalking.org/server",
      cardMeta: "#regeln · angepinnt",
      cardWarning: "keine Trashtalking-Zone",
    },
    ticker: [
      "Achtung",
      "kein Trashtalking",
      "lies den Raum",
      "ehrgeizig, nicht gemein",
    ],
    signal: {
      eyebrow: "01 — was das bedeutet",
      title: "Der Link ist das Signal.",
      lead:
        "Wir können nicht sehen, welcher Server dich geschickt hat – genau das ist der Punkt. Ein solcher Link kommt von den Leuten, die den Server leiten. Sie wollen einen Ort, an dem alle spielen können, ohne niedergemacht zu werden.",
      note: "Wenn du nur zum Trollen hier bist: falscher Raum.",
      cards: [
        {
          title: "Nimm es als Kompliment.",
          body:
            "Jemand hat sich die Mühe gemacht, einen Standard zu setzen. Das ist seltener, als es sein sollte.",
        },
        {
          title: "Die Latte liegt hier höher.",
          body:
            "Trashtalking, Beleidigungen und gezielte Angriffe sind in diesem Server keine „Witze“.",
        },
        {
          title: "Du kannst weiter Gas geben.",
          body:
            "Niemand will, dass du aufhörst zu kämpfen. Hör nur auf, auf die Person zu zielen.",
        },
      ],
    },
    members: {
      eyebrow: "02 — wenn du Mitglied bist",
      title: "So bist du hier willkommen.",
      lead: "Vier kleine Dinge, die das meiste abdecken.",
      items: [
        {
          title: "Lies die angepinnten Regeln.",
          body:
            "Dieser Link steht meist neben einer Regel gegen Belästigung, Beleidigungen oder gezielte Demütigung. Das ist kein Kleingedrucktes.",
        },
        {
          title: "Bleib beim Spiel.",
          body:
            "„Was für ein kranker Flick“ ist Respekt. „Du bist Müll“ ist etwas anderes.",
        },
        {
          title: "Merke, wann der Witz vorbei ist.",
          body:
            "Wenn jemand still wird oder dich bittet aufzuhören: lass es. Kein Nachtreten, kein „war ein Witz“.",
        },
        {
          title: "Melde, statt zu eskalieren.",
          body:
            "Screenshots schlagen Diskussionen. Das Team kann nur handeln, was es sieht.",
        },
      ],
    },
    owners: {
      eyebrow: "03 — wenn du den Server leitest",
      title: "Mach die Regel sichtbar.",
      lead:
        "Standards funktionieren, wenn man sie sieht, bevor man postet.",
      steps: [
        {
          title: "Pinne sie dorthin, wo Neue schauen.",
          body:
            "#welcome, #rules, #server-info – wo der erste Klick landet.",
        },
        {
          title: "Formuliere sie klar.",
          body:
            "Keine Beleidigungen. Keine gezielte Belästigung. Keine „Witze“ nach einem „Stopp“.",
        },
        {
          title: "Setz sie für alle gleich durch.",
          body:
            "Moderation, die nur Stammmitglieder schützt, ist keine Moderation.",
        },
        {
          title: "Gib Leuten eine Stimme.",
          body:
            "Ein privater Meldekanal und Mods, die zuhören, bringen mehr als eine Warnung im Chat.",
        },
      ],
    },
    embed: {
      eyebrow: "04 — copy-paste",
      title: "Mit einem Webhook ankündigen.",
      lead:
        "Füge deine Discord-Webhook-URL ein und poste die Ankündigung direkt auf deinen Server — in #rules, #welcome oder überall, wo neue Mitglieder hinschauen.",
      snippet:
        "**Benimm dich.** Trashtalking gehört hier nicht zum Spiel. Bevor du queue'st, lies das: https://stoptrashtalking.org/server",
      copy: "Nachricht kopieren",
      copied: "Kopiert. Pinne los.",
      hint: "Markdown inklusive. Der Link öffnet diese Seite auf Englisch; Mitglieder können die Sprache im Menü wechseln.",
      webhookUrlLabel: "Discord-Webhook-URL",
      webhookUrlPlaceholder: "https://discord.com/api/webhooks/…",
      serverNameLabel: "Servername (optional)",
      serverNamePlaceholder: "z. B. Die gute Lobby",
      send: "An Discord senden",
      sending: "Wird gesendet…",
      sent: "Gesendet. Willkommen in der No-Trash-Talk-Zone.",
      failed: "Nachricht konnte nicht gesendet werden. Prüfe die Webhook-URL.",
      invalid: "Bitte füge eine gültige Discord-Webhook-URL ein.",
      preview: "Deine Nachricht",
      defaultServer: "Dieser Server",
      message:
        "**{server}** nutzt jetzt **stoptrashtalking.org**.\n\nKein Trash Talk hier — sei wettbewerbsfähig, nicht grausam. Lies die Regeln vor deiner ersten Runde: {url}\n\nGG > EZ",
    },
    disclaimer: {
      title: "Ein kleines, ehrliches Wort",
      body:
        "Diese Seite kann deinen Server nicht erkennen oder identifizieren, und wir sammeln diese Daten nicht. Das Signal ist der Link selbst – jemand hat ihn bewusst vor dich gelegt. Wenn du dieser Jemand bist: danke, dass du die Latte höher legst.",
    },
    cta: {
      title: "Bessere Lobbys beginnen hier.",
      body: "Lies das Manifest und gib es weiter.",
      home: "Zurück zum Manifest",
      copy: "Server-Link kopieren",
      copied: "Kopiert. Heb die Latte.",
    },
  },
};

export default de;
