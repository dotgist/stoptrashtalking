import type { Dictionary } from "../types";

const en: Dictionary = {
  meta: {
    homeTitle: "stoptrashtalking — competitive, not cruel",
    homeDescription:
      "A tiny manifesto for better lobbies. GG means good game, not “get good.” Play hard, stay decent.",
    serverTitle: "For Discord servers — stoptrashtalking",
    serverDescription:
      "Saw this link in a server's info channel? Here's what that means, how to fit in, and how to make your own server a no-trash-talk zone.",
  },
  common: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    language: "Language",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Copy failed",
    backHome: "Back home",
    availableIn: "Available in",
    backToTop: "Back to top",
    newTab: "opens in a new tab",
  },
  nav: {
    why: "Why",
    examples: "Examples",
    faq: "FAQ",
    servers: "Server guide",
    cta: "Add to your server",
  },
  home: {
    hero: {
      eyebrow: "a tiny manifesto for better lobbies",
      titleTop: "stop",
      titleWord: "trashtalking",
      titleEnd: ".",
      lead:
        "GG means good game. Not “get good.” There's a person behind every username — someone who came here to have fun, just like you.",
      body:
        "No lectures. No tracking. Just one rule we could all use: be competitive, not cruel.",
      primary: "Why it matters",
      secondary: "I run a server",
      scroll: "scroll — it gets nicer",
      badgeA: "zero slurs",
      badgeB: "zero excuses",
      stats: [
        { value: "01", label: "rule: be decent" },
        { value: "0", label: "slurs required" },
        { value: "07", label: "languages" },
        { value: "GG>EZ", label: "the only score" },
      ],
    },
    ticker: {
      label: "things we can retire in 2026:",
      words: [
        "ez",
        "git gud",
        "you're trash",
        "uninstall",
        "skill issue",
        "cry more",
        "noob",
        "touch grass",
      ],
    },
    why: {
      eyebrow: "01 — the point",
      title: "It's never just a game.",
      lead:
        "For someone on the other side of the screen, this might be the one match they had time for today. The one place they felt like they belonged.",
      body:
        "Trash talk often hides behind the word “banter.” But banter needs two people laughing. When one person goes quiet, logs off, or stops queueing, it was never banter — it was a bad time with an audience.",
      quote: "GG takes two seconds. A grudge can follow someone for weeks.",
      cards: [
        {
          k: "01",
          title: "Words stick.",
          body:
            "You'll forget the score. Someone will remember how you made them feel.",
        },
        {
          k: "02",
          title: "Skill isn't a license.",
          body:
            "Being good at a game doesn't give you the right to be cruel inside it.",
        },
        {
          k: "03",
          title: "Every lobby is someone's escape.",
          body:
            "For some people, this is the best part of the day. Don't be the worst part of it.",
        },
      ],
    },
    examples: {
      eyebrow: "02 — two endings",
      title: "Same lobby. Different aftertaste.",
      lead:
        "What people remember after a match is rarely the score. It's how the game felt.",
      dontTitle: "Don't do this",
      dontNote:
        "A win is still a win. Adding an insult just makes the lobby smaller.",
      doTitle: "Try this instead",
      doNote:
        "Same confidence, same competitive edge — minus the collateral damage.",
      dontChat: [
        { name: "Mia", avatar: "M", time: "21:04", text: "nice shot!!" },
        {
          name: "Leo",
          avatar: "L",
          time: "21:04",
          text: "lucky. you're trash",
          tone: "bad",
        },
        { name: "Mia", avatar: "M", time: "21:05", text: "…" },
        { name: "Leo", avatar: "L", time: "21:05", text: "ez", tone: "bad" },
      ],
      doChat: [
        { name: "Mia", avatar: "M", time: "21:04", text: "nice shot!!" },
        { name: "Leo", avatar: "L", time: "21:04", text: "thanks! gg", tone: "calm" },
        { name: "Mia", avatar: "M", time: "21:05", text: "gg wp. rematch?" },
        { name: "Leo", avatar: "L", time: "21:05", text: "anytime.", tone: "calm" },
      ],
      channel: "# general",
      live: "live",
    },
    swaps: {
      eyebrow: "03 — the swap",
      title: "Same thought. Better words.",
      lead:
        "You don't have to become a poet. Just aim at the play, not the person.",
      note: "Still competitive. Still trying to win. Just not trying to hurt.",
      rows: [
        { bad: "ez", good: "gg" },
        { bad: "you're so bad", good: "close one" },
        { bad: "uninstall", good: "rematch?" },
        { bad: "skill issue", good: "nice play" },
        { bad: "cry more", good: "all good?" },
      ],
    },
    serverTeaser: {
      eyebrow: "04 — discord",
      title: "Your server's vibe is a choice.",
      body:
        "Drop this link in #rules or #welcome. It's a quiet way to say: we play to have fun here, and trash talk isn't part of the deal.",
      button: "Open the server guide",
      note: "No signup. No tracking. Just a link.",
    },
    faq: {
      eyebrow: "05 — fair questions",
      title: "Fair questions.",
      items: [
        {
          q: "Isn't trash talk just part of gaming?",
          a: "It's part of some gaming cultures — usually the parts people leave. Competition doesn't need cruelty. You can be intense, focused, and still decent in chat.",
        },
        {
          q: "What if someone trash talks me first?",
          a: "You don't owe anyone a fight. Mute, report, or log off. Responding rarely fixes the other person and usually ruins your own mood. Protect your peace, then go win the next one.",
        },
        {
          q: "Where exactly is the line?",
          a: "If everyone's laughing, it might be banter. If someone goes quiet, asks you to stop, or you start targeting who they are instead of how they play — it stopped being a joke.",
        },
        {
          q: "What about Discord servers?",
          a: "Server rules set the tone more than any single message. Put the expectation in writing, enforce it evenly, and give people an easy way to report. The server guide covers the rest.",
        },
        {
          q: "Does this site track me?",
          a: "No. No accounts, no ad cookies, no analytics following you around. This is a static page with a simple request.",
        },
      ],
    },
    cta: {
      eyebrow: "one rule",
      title: "Competitive, not cruel.",
      body:
        "Paste this link where new members actually look. It's a small nudge that says a lot about the server you want to build.",
      copy: "Copy the link",
      copied: "Copied. Go be nice.",
      button: "Server guide",
    },
    footer: {
      statement:
        "Half serious, fully sincere. If someone sent you this after a match, take a breath — then pass it on.",
      disclaimer:
        "Not affiliated with any game or platform. Just a small site with a big ask.",
      made: "Made for better lobbies. No cookies. No tracking.",
      openSource: "This site is open source.",
      openSourceCta: "View the source",
      madeBy: "Made by {name} with ♥",
    },
  },
  server: {
    hero: {
      eyebrow: "the server page",
      titleTop: "no",
      titleWord: "trash talk",
      titleEnd: ".",
      lead:
        "Seeing this link in a server's info channel is your heads-up: this place draws a line at trash talk. That's a good thing. Here's how to fit right in.",
      badgeA: "respect the rule",
      badgeB: "gg > ez",
      primary: "For members",
      secondary: "For server owners",
      cardTitle: "Pinned message",
      cardBody:
        "Play nice. Trash talk isn't part of the game here. → stoptrashtalking.org/server",
      cardMeta: "#rules · pinned",
      cardWarning: "no trash talk zone",
    },
    ticker: [
      "heads up",
      "no trash talk",
      "read the room",
      "competitive, not cruel",
    ],
    signal: {
      eyebrow: "01 — what this means",
      title: "The link is the signal.",
      lead:
        "We can't see which server sent you — and that's the point. A link like this is chosen by the people running the place. It means they want a room where everyone can play without being torn down.",
      note: "If you're just here to troll, this isn't the room for it.",
      cards: [
        {
          title: "Take it as a compliment.",
          body:
            "Someone cared enough to set a standard. That's rarer than it should be.",
        },
        {
          title: "The bar is higher here.",
          body:
            "Trash talk, slurs, and targeted insults aren't “just jokes” in this server.",
        },
        {
          title: "You can still compete.",
          body:
            "Nobody wants you to stop trying. Just stop aiming at the person.",
        },
      ],
    },
    members: {
      eyebrow: "02 — if you're a member",
      title: "How to be welcome here.",
      lead: "Four small things that cover most of it.",
      items: [
        {
          title: "Read the pinned rules.",
          body:
            "This link is usually paired with a rule against harassment, slurs, or targeted insults. It's not fine print.",
        },
        {
          title: "Keep it about the play.",
          body:
            "“That was a crazy flick” is hype. “You're trash” is a different thing.",
        },
        {
          title: "Notice when it stops being funny.",
          body:
            "If someone goes quiet or asks you to stop, drop it. No follow-up, no “it was a joke.”",
        },
        {
          title: "Report instead of escalating.",
          body:
            "Screenshots beat arguments. Staff can't act on what they can't see.",
        },
      ],
    },
    owners: {
      eyebrow: "03 — if you run the server",
      title: "Make the rule visible.",
      lead:
        "Standards work when people can see them before they post.",
      steps: [
        {
          title: "Pin it where new members look.",
          body:
            "#welcome, #rules, #server-info — wherever the first click lands.",
        },
        {
          title: "Pair it with clear wording.",
          body:
            "No slurs. No targeted harassment. No “jokes” after someone says stop.",
        },
        {
          title: "Enforce it evenly.",
          body:
            "Moderation that only protects regulars isn't moderation.",
        },
        {
          title: "Give people a way to speak up.",
          body:
            "A private report channel and moderators who listen do more than a warning in chat.",
        },
      ],
    },
    embed: {
      eyebrow: "04 — copy-paste",
      title: "Announce it with a webhook.",
      lead:
        "Paste your Discord webhook URL to post the announcement straight into your server — in #rules, #welcome, or wherever new members look.",
      snippet:
        "**Play nice.** Trash talk isn't part of the game here. Before you queue, read this: https://stoptrashtalking.org/server",
      copy: "Copy the message",
      copied: "Copied. Pin away.",
      hint: "Markdown included. The link opens this page in English; members can switch languages from the menu.",
      webhookUrlLabel: "Discord webhook URL",
      webhookUrlPlaceholder: "https://discord.com/api/webhooks/…",
      serverNameLabel: "Server name (optional)",
      serverNamePlaceholder: "e.g. The Good Lobby",
      send: "Send to Discord",
      sending: "Sending…",
      sent: "Sent. Welcome to the no-trash-talk zone.",
      failed: "Couldn't send the message. Double-check the webhook URL.",
      invalid: "Please paste a valid Discord webhook URL.",
      preview: "Your message",
      defaultServer: "This server",
      message:
        "**{server}** now uses **stoptrashtalking.org**.\n\nNo trash talk here — be competitive, not cruel. Read the rules before your first queue: {url}\n\nGG > EZ",
    },
    disclaimer: {
      title: "A small honest note",
      body:
        "This page can't detect or identify your server, and we don't collect that data. The signal is the link itself — someone chose to put it in front of you. If that someone is you, thanks for raising the bar.",
    },
    cta: {
      title: "Better lobbies start here.",
      body: "Read the manifesto, then pass it on.",
      home: "Back to the manifesto",
      copy: "Copy the server page link",
      copied: "Copied. Go raise the bar.",
    },
  },
};

export default en;
