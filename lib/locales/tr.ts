import type { Dictionary } from "../types";

const tr: Dictionary = {
  meta: {
    homeTitle: "stoptrashtalking — rekabetçi ol, acımasız olma",
    homeDescription:
      "Daha iyi lobiler için küçük bir manifesto. GG, “iyi oyun” demek; “daha iyi ol” değil. Oyunu ciddiye al, insanlığını kaybetme.",
    serverTitle: "Discord sunucuları için — stoptrashtalking",
    serverDescription:
      "Bu linki bir sunucunun bilgilendirme kanalında mı gördün? Ne anlama geldiğini, nasıl uyum sağlayacağını ve kendi sunucunu nasıl trash talk'tan arındıracağını öğren.",
  },
  common: {
    skip: "İçeriğe geç",
    menu: "Menü",
    close: "Kapat",
    language: "Dil",
    themeToLight: "Açık moda geç",
    themeToDark: "Koyu moda geç",
    copy: "Kopyala",
    copied: "Kopyalandı",
    copyFailed: "Kopyalanamadı",
    backHome: "Ana sayfaya dön",
    availableIn: "Diller",
    backToTop: "Başa dön",
    newTab: "yeni sekmede açılır",
  },
  nav: {
    why: "Neden",
    examples: "Örnekler",
    faq: "SSS",
    servers: "Sunucu rehberi",
    cta: "Sunucuna ekle",
  },
  home: {
    hero: {
      eyebrow: "daha iyi lobiler için küçük bir manifesto",
      titleTop: "stop",
      titleWord: "trashtalking",
      titleEnd: ".",
      lead:
        "GG, “iyi oyun” demek. “Daha iyi ol” değil. Her kullanıcı adının arkasında bir insan var — tıpkı senin gibi buraya eğlenmeye gelmiş biri.",
      body:
        "Nutuk yok. Takip yok. Hepimize iyi gelecek tek bir kural: rekabetçi ol, acımasız olma.",
      primary: "Neden önemli?",
      secondary: "Bir sunucum var",
      scroll: "kaydır — güzelleşiyor",
      badgeA: "sıfır hakaret",
      badgeB: "sıfır bahane",
      stats: [
        { value: "01", label: "kural: düzgün ol" },
        { value: "0", label: "gereken hakaret" },
        { value: "07", label: "dil" },
        { value: "GG>EZ", label: "tek skor" },
      ],
    },
    ticker: {
      label: "2026'da emekliye ayırabileceklerimiz:",
      words: [
        "ez",
        "git öğren",
        "sen çöpsün",
        "oyunu sil",
        "beceriksiz",
        "daha çok ağla",
        "noob",
        "çimene dokun",
      ],
    },
    why: {
      eyebrow: "01 — mesele",
      title: "Bu asla sadece bir oyun değil.",
      lead:
        "Ekranın diğer tarafındaki biri için bu, bugün oynamaya zaman bulabildiği tek maç olabilir. Kendini ait hissettiği tek yer.",
      body:
        "Trash talk çoğu zaman “şakalaşma” kelimesinin arkasına saklanır. Ama şakalaşma iki kişinin gülmesiyle olur. Biri susuyorsa, oyundan çıkıyorsa ya da bir daha sıraya girmiyorsa, o şakalaşma değildi — seyircisi olan kötü bir andı.",
      quote: "“GG” iki saniye sürer. Bir kırgınlık haftalarca peşinden gelebilir.",
      cards: [
        {
          k: "01",
          title: "Sözler kalır.",
          body:
            "Skoru unutursun. Birileri ona nasıl hissettirdiğini hatırlar.",
        },
        {
          k: "02",
          title: "Yetenek bir ruhsat değildir.",
          body:
            "Bir oyunda iyi olmak, o oyunun içinde acımasız olma hakkını vermez.",
        },
        {
          k: "03",
          title: "Her lobi birinin kaçışıdır.",
          body:
            "Bazıları için günün en güzel kısmı burası. Sen en kötü kısmı olma.",
        },
      ],
    },
    examples: {
      eyebrow: "02 — iki final",
      title: "Aynı lobi. Farklı tat.",
      lead:
        "İnsanların maçtan sonra hatırladığı şey nadiren skordur. Oyunun nasıl hissettirdiğidir.",
      dontTitle: "Bunu yapma",
      dontNote:
        "Kazanç kazançtır. Üstüne hakaret eklemek sadece lobiyi küçültür.",
      doTitle: "Bunun yerine şunu dene",
      doNote:
        "Aynı özgüven, aynı rekabet — yan hasar olmadan.",
      dontChat: [
        { name: "Mia", avatar: "M", time: "21:04", text: "güzel atış!!" },
        {
          name: "Leo",
          avatar: "L",
          time: "21:04",
          text: "şans. sen çöpsün",
          tone: "bad",
        },
        { name: "Mia", avatar: "M", time: "21:05", text: "…" },
        { name: "Leo", avatar: "L", time: "21:05", text: "ez", tone: "bad" },
      ],
      doChat: [
        { name: "Mia", avatar: "M", time: "21:04", text: "güzel atış!!" },
        { name: "Leo", avatar: "L", time: "21:04", text: "sağ ol! gg", tone: "calm" },
        { name: "Mia", avatar: "M", time: "21:05", text: "gg wp. rövanş?" },
        { name: "Leo", avatar: "L", time: "21:05", text: "her zaman.", tone: "calm" },
      ],
      channel: "# genel",
      live: "canlı",
    },
    swaps: {
      eyebrow: "03 — takas",
      title: "Aynı düşünce. Daha iyi kelimeler.",
      lead:
        "Şair olmana gerek yok. Sadece oyuna odaklan, kişiye değil.",
      note:
        "Hâlâ rekabetçisin. Hâlâ kazanmaya çalışıyorsun. Sadece kimseyi incitmeye çalışmıyorsun.",
      rows: [
        { bad: "ez", good: "gg" },
        { bad: "çok kötüsün", good: "az kaldı" },
        { bad: "oyunu sil", good: "rövanş?" },
        { bad: "beceriksizlik", good: "güzel oyundu" },
        { bad: "daha çok ağla", good: "sorun yok?" },
      ],
    },
    serverTeaser: {
      eyebrow: "04 — discord",
      title: "Sunucunun havası bir tercih.",
      body:
        "Bu linki #rules veya #welcome kanalına bırak. Burada eğlenmek için oynuyoruz ve trash talk bu işin parçası değil, demenin sessiz bir yolu.",
      button: "Sunucu rehberini aç",
      note: "Kayıt yok. Takip yok. Sadece bir link.",
    },
    faq: {
      eyebrow: "05 — adil sorular",
      title: "Adil sorular.",
      items: [
        {
          q: "Trash talk oyunun bir parçası değil mi?",
          a: "Bazı oyun kültürlerinin parçası — genelde insanların terk ettiği kısımların. Rekabetin acımasızlığa ihtiyacı yok. Ateşli, odaklı ve yine de kibar olabilirsin.",
        },
        {
          q: "Biri önce bana trash talk yaparsa?",
          a: "Kimseyle kavga etmek zorunda değilsin. Sustur, bildir ya da çık. Cevap vermek karşındakini nadiren düzeltir, kendi modunu genelde bozar. Huzurunu koru, sonra bir sonraki maçı kazan.",
        },
        {
          q: "Sınır tam olarak nerede?",
          a: "Herkes gülüyorsa bu şakalaşma olabilir. Biri susarsa, durmanı isterse ya da oynayışı yerine kim olduğunu hedef almaya başlarsan — artık şaka değildir.",
        },
        {
          q: "Discord sunucuları ne olacak?",
          a: "Sunucu kuralları tek bir mesajdan daha çok ton belirler. Beklentiyi yazıya dök, herkese eşit uygula ve insanlara kolay bir bildirim yolu ver. Gerisini sunucu rehberi anlatıyor.",
        },
        {
          q: "Bu site beni takip ediyor mu?",
          a: "Hayır. Hesap yok, reklam çerezi yok, peşinden gelen analitik yok. Bu, basit bir ricası olan statik bir sayfa.",
        },
      ],
    },
    cta: {
      eyebrow: "tek kural",
      title: "Rekabetçi ol. Acımasız olma.",
      body:
        "Bu linki yeni üyelerin gerçekten baktığı bir yere yapıştır. Kurmak istediğin sunucu hakkında çok şey anlatan küçük bir işaret.",
      copy: "Linki kopyala",
      copied: "Kopyalandı. Şimdi iyi ol.",
      button: "Sunucu rehberi",
    },
    footer: {
      statement:
        "Yarı ciddi, tamamen içten. Bir maçtan sonra biri bunu gönderdiyse bir nefes al — sonra sen de ilet.",
      disclaimer:
        "Hiçbir oyun veya platformla bağlantılı değil. Büyük bir ricası olan küçük bir site.",
      made: "Daha iyi lobiler için yapıldı. Çerez yok. Takip yok.",
      openSource: "Bu site açık kaynak.",
      openSourceCta: "Kaynağı gör",
      madeBy: "{name} tarafından ♥ ile yapıldı",
    },
  },
  server: {
    hero: {
      eyebrow: "sunucu sayfası",
      titleTop: "hayır",
      titleWord: "trash talk",
      titleEnd: ".",
      lead:
        "Bu linki bir sunucunun bilgilendirme kanalında gördüysen bu bir uyarıdır: burada trash talk'a sınır çizilmiş. Bu iyi bir şey. Nasıl uyum sağlayacağın aşağıda.",
      badgeA: "kurala saygı",
      badgeB: "gg > ez",
      primary: "Üyeler için",
      secondary: "Sunucu sahipleri için",
      cardTitle: "Sabitlenmiş mesaj",
      cardBody:
        "Uslu oyna. Trash talk burada oyunun parçası değil. → stoptrashtalking.org/server",
      cardMeta: "#kurallar · sabitlendi",
      cardWarning: "trash talk yasak bölge",
    },
    ticker: [
      "dikkat",
      "trash talk yok",
      "ortamı oku",
      "rekabetçi ol, acımasız olma",
    ],
    signal: {
      eyebrow: "01 — bu ne demek?",
      title: "Linkin kendisi mesaj.",
      lead:
        "Hangi sunucudan geldiğini göremiyoruz — asıl mesele de bu. Böyle bir link, o sunucuyu yönetenlerin tercihi. Herkesin yıkılmadan oynayabileceği bir ortam istiyorlar.",
      note: "Buraya sadece trollemek için geldiysen burası uygun bir yer değil.",
      cards: [
        {
          title: "Bunu bir iltifat say.",
          body:
            "Birileri bir standart koymayı önemsemiş. Bu, olması gerekenden daha nadir.",
        },
        {
          title: "Burada çıta daha yüksek.",
          body:
            "Trash talk, hakaret ve kişisel saldırılar bu sunucuda “şaka” değil.",
        },
        {
          title: "Hâlâ rekabet edebilirsin.",
          body:
            "Kimse denemeyi bırakmanı istemiyor. Sadece kişiyi hedef almayı bırak.",
        },
      ],
    },
    members: {
      eyebrow: "02 — üyeysen",
      title: "Burada nasıl hoş karşılanırsın.",
      lead: "Çoğu durumu kapsayan dört küçük şey.",
      items: [
        {
          title: "Sabitlenen kuralları oku.",
          body:
            "Bu link genelde taciz, hakaret veya hedefli aşağılamaya karşı bir kuralla birlikte durur. Bunlar ufak yazı değil.",
        },
        {
          title: "Oyunla ilgili tut.",
          body:
            "“Şu flick deliydi” övgüdür. “Sen çöpsün” başka bir şeydir.",
        },
        {
          title: "Şakanın bittiği yeri fark et.",
          body:
            "Biri susarsa ya da durmanı isterse bırak. Devamı yok, “şakaydı” yok.",
        },
        {
          title: "Tırmandırmak yerine bildir.",
          body:
            "Ekran görüntüleri tartışmayı yener. Yetkililer göremedikleri şeye müdahale edemez.",
        },
      ],
    },
    owners: {
      eyebrow: "03 — sunucuyu sen yönetiyorsan",
      title: "Kuralı görünür kıl.",
      lead:
        "Standartlar, insanlar paylaşmadan önce görebildiğinde işe yarar.",
      steps: [
        {
          title: "Yeni üyelerin baktığı yere sabitle.",
          body:
            "#welcome, #rules, #server-info — ilk tıklamanın indiği yer.",
        },
        {
          title: "Net ifadelerle eşleştir.",
          body:
            "Hakaret yok. Hedefli taciz yok. Biri “dur” dedikten sonra “şaka” yok.",
        },
        {
          title: "Herkese eşit uygula.",
          body:
            "Yalnızca düzenli üyeleri koruyan moderasyon, moderasyon değildir.",
        },
        {
          title: "İnsanlara konuşma yolu ver.",
          body:
            "Özel bir bildirim kanalı ve dinleyen moderatörler, sohbetteki bir uyarıdan fazlasını yapar.",
        },
      ],
    },
    embed: {
      eyebrow: "04 — kopyala-yapıştır",
      title: "Webhook ile duyur.",
      lead:
        "Discord webhook adresini yapıştır, duyuru doğrudan sunucuna gitsin — #rules, #welcome ya da yeni üyelerin baktığı her yere.",
      snippet:
        "**Uslu oyna.** Trash talk burada oyunun parçası değil. Sıraya girmeden önce şunu oku: https://stoptrashtalking.org/server",
      copy: "Mesajı kopyala",
      copied: "Kopyalandı. Sabitle gitsin.",
      hint: "Markdown dahil. Link bu sayfayı İngilizce açar; üyeler menüden dil değiştirebilir.",
      webhookUrlLabel: "Discord webhook adresi",
      webhookUrlPlaceholder: "https://discord.com/api/webhooks/…",
      serverNameLabel: "Sunucu adı (isteğe bağlı)",
      serverNamePlaceholder: "örn. İyi Lobiler Kulübü",
      send: "Discord'a gönder",
      sending: "Gönderiliyor…",
      sent: "Gönderildi. Trash talk'sız bölgeye hoş geldin.",
      failed: "Mesaj gönderilemedi. Webhook adresini kontrol edip tekrar dene.",
      invalid: "Lütfen geçerli bir Discord webhook adresi yapıştır.",
      preview: "Mesajın önizlemesi",
      defaultServer: "Bu sunucu",
      message:
        "**{server}** artık **stoptrashtalking.org** kullanıyor.\n\nBurada trash talk yok: rekabetçi ol, acımasız olma. İlk maçından önce kuralları oku: {url}\n\nGG > EZ",
    },
    disclaimer: {
      title: "Küçük ve dürüst bir not",
      body:
        "Bu sayfa sunucunu tespit edemez veya tanımlayamaz; bu verileri toplamıyoruz. İşaret, linkin kendisi — birileri onu senin önüne koymayı seçmiş. O birileri sensen, çıtayı yükselttiğin için teşekkürler.",
    },
    cta: {
      title: "Daha iyi lobiler burada başlar.",
      body: "Manifestoyu oku, sonra ilet.",
      home: "Manifestoya dön",
      copy: "Sunucu sayfası linkini kopyala",
      copied: "Kopyalandı. Çıtayı yükselt.",
    },
  },
};

export default tr;
