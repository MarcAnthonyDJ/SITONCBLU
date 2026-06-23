import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { X, Menu, UtensilsCrossed, Flame, Leaf, Wine, Music, PartyPopper, Calendar, Users, Star, Phone, MapPin, Clock, Car } from "lucide-react";
const logoImg = "/assets/logo-ncdining-DrjhcF3u.png";
const navLinks = [
  { href: "#chi-siamo", label: "Chi Siamo" },
  { href: "#ristorante", label: "Ristorante" },
  { href: "#cocktail-bar", label: "Cocktail Bar" },
  { href: "#musica-eventi", label: "Musica & Eventi" },
  { href: "#recensioni", label: "Recensioni" },
  { href: "#galleria", label: "Galleria" },
  { href: "#contatti", label: "Contatti" }
];
function Header() {
  const [open, setOpen] = useState(false);
  return /* @__PURE__ */ jsxs("header", { className: "fixed top-0 left-0 right-0 z-50 bg-warm-white/90 backdrop-blur-md border-b border-border", children: [
    /* @__PURE__ */ jsxs("div", { className: "section-container flex items-center justify-between px-4 py-3", children: [
      /* @__PURE__ */ jsxs("a", { href: "#", className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsx("img", { src: logoImg, alt: "NC Blu", className: "h-10 w-auto object-contain" }),
        /* @__PURE__ */ jsx("span", { className: "font-heading text-xl font-semibold text-navy", children: "NC Blu" })
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "hidden md:flex items-center gap-6", children: navLinks.map((l) => /* @__PURE__ */ jsx(
        "a",
        {
          href: l.href,
          className: "text-sm font-medium text-foreground/70 hover:text-gold-dark transition-colors",
          children: l.label
        },
        l.href
      )) }),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "md:hidden p-2 text-foreground",
          onClick: () => setOpen(!open),
          "aria-label": "Menu",
          children: open ? /* @__PURE__ */ jsx(X, { size: 24 }) : /* @__PURE__ */ jsx(Menu, { size: 24 })
        }
      )
    ] }),
    open && /* @__PURE__ */ jsx("nav", { className: "md:hidden bg-warm-white border-t border-border px-4 py-4 flex flex-col gap-3", children: navLinks.map((l) => /* @__PURE__ */ jsx(
      "a",
      {
        href: l.href,
        className: "text-sm font-medium text-foreground/70 hover:text-gold-dark transition-colors py-1",
        onClick: () => setOpen(false),
        children: l.label
      },
      l.href
    )) })
  ] });
}
const heroImg = "/assets/hero-ncdining-GJzLrb4B.jpg";
function HeroSection() {
  return /* @__PURE__ */ jsxs("section", { className: "relative min-h-screen flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ jsx(
      "img",
      {
        src: heroImg,
        alt: "NC Blu Roma — ristorante bordo piscina e music club a Saxa Rubra",
        className: "absolute inset-0 w-full h-full object-cover",
        width: 1920,
        height: 1080
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-black/30 via-black/15 to-black/50" }),
    /* @__PURE__ */ jsxs("div", { className: "relative z-10 text-center px-4 max-w-3xl", children: [
      /* @__PURE__ */ jsx("p", { className: "text-gold text-sm md:text-base uppercase tracking-[0.3em] mb-4 font-medium drop-shadow", children: "Ristorante e Music Club a Saxa Rubra, Roma" }),
      /* @__PURE__ */ jsx("h1", { className: "font-heading text-4xl md:text-6xl font-bold text-primary-foreground mb-6 drop-shadow-lg leading-tight", children: "NC Blu" }),
      /* @__PURE__ */ jsx("p", { className: "text-lg md:text-2xl text-primary-foreground/90 mb-2 drop-shadow font-light italic", children: "Dove gusto e musica si incontrano" }),
      /* @__PURE__ */ jsx("p", { className: "text-base md:text-lg text-primary-foreground/75 mb-8 drop-shadow font-light", children: "Ristorante a bordo piscina & Cocktail Bar" }),
      /* @__PURE__ */ jsx("a", { href: "#chi-siamo", className: "btn-gold text-lg", children: "Scopri di più" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce", children: /* @__PURE__ */ jsx("svg", { width: "32", height: "32", viewBox: "0 0 24 24", fill: "none", stroke: "white", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsx("path", { d: "M12 5v14M5 12l7 7 7-7" }) }) })
  ] });
}
const piscinaImg = "/assets/ncdining-real-piscina-Bjq4uv7o.jpg";
function ChiSiamoSection() {
  return /* @__PURE__ */ jsx("section", { id: "chi-siamo", className: "section-padding bg-cream-gradient", children: /* @__PURE__ */ jsxs("div", { className: "section-container", children: [
    /* @__PURE__ */ jsx("h2", { className: "section-title", children: "Chi Siamo" }),
    /* @__PURE__ */ jsx("div", { className: "gold-accent" }),
    /* @__PURE__ */ jsx("p", { className: "section-subtitle", children: "La tua serata perfetta a Roma Nord." }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-5 text-foreground/80 leading-relaxed", children: [
        /* @__PURE__ */ jsx("p", { children: "NC Blu è il ristorante a bordo piscina e cocktail bar di di Saxa Rubra a Roma. Un luogo dove la cucina di qualità incontra l'eleganza di una location immersa nel verde." }),
        /* @__PURE__ */ jsx("p", { children: "Il nostro ambiente unisce convivialità e raffinatezza: cene sotto le stelle, aperitivi al tramonto, serate con musica dal vivo e piano bar che rendono ogni momento speciale." }),
        /* @__PURE__ */ jsx("p", { children: "Se sei alla ricerca di un'esperienza unica, NC BLU ti accoglie con un servizio cortese, piatti eccellenti e un'atmosfera che non dimenticherai." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: piscinaImg,
          alt: "Piscina del ristorante bordo piscina NC Blu Roma a Saxa Rubra",
          className: "w-full max-w-md rounded-2xl object-cover shadow-lg aspect-[4/3]",
          loading: "lazy"
        }
      ) })
    ] })
  ] }) });
}
const tavoloImg = "/assets/ncdining-real-tavolo-DKjOrVDC.jpg";
const highlights = [
  { icon: UtensilsCrossed, title: "Cucina di qualità", desc: "Piatti freschi preparati con ingredienti selezionati e tanta passione" },
  { icon: Flame, title: "Fritti & Specialità", desc: "Frittura croccante, mozzarella di bufala, primi piatti eccellenti" },
  { icon: Leaf, title: "Menu Fit & Proteico", desc: "Proposte sane e bilanciate, ideali per chi frequenta il club sportivo" },
  { icon: Wine, title: "Ottimo rapporto qualità/prezzo", desc: "Qualità alta, prezzi accessibili. I nostri ospiti tornano sempre" }
];
function RistoranteSection() {
  return /* @__PURE__ */ jsx("section", { id: "ristorante", className: "section-padding", children: /* @__PURE__ */ jsxs("div", { className: "section-container", children: [
    /* @__PURE__ */ jsx("h2", { className: "section-title", children: "Il Ristorante" }),
    /* @__PURE__ */ jsx("div", { className: "gold-accent" }),
    /* @__PURE__ */ jsxs("p", { className: "section-subtitle whitespace-pre-line", children: [
      "Sapori autentici e ingredienti freschi, un'esperienza che conquista al primo assaggio.",
      "\n",
      "Aperto a pranzo tutti i giorni.",
      "\n",
      "Cena, aperitivi e music club, solo su prenotazione."
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 gap-6 mb-12", children: highlights.map((s) => /* @__PURE__ */ jsxs("div", { className: "card-elegant p-6 flex items-start gap-4", children: [
      /* @__PURE__ */ jsx("div", { className: "inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold-light shrink-0", children: /* @__PURE__ */ jsx(s.icon, { className: "w-6 h-6 text-gold-dark" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-heading text-lg font-semibold text-navy mb-1", children: s.title }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: s.desc })
      ] })
    ] }, s.title)) }),
    /* @__PURE__ */ jsx(
      "img",
      {
        src: tavoloImg,
        alt: "Tavolo apparecchiato al ristorante bordo piscina Roma NC Blu",
        className: "w-full max-h-96 object-cover rounded-2xl shadow-lg",
        loading: "lazy",
        width: 1024,
        height: 1024
      }
    )
  ] }) });
}
const cocktailsImg = "/assets/ncdining-cocktails-Bk1-I9ws.jpg";
function CocktailBarSection() {
  return /* @__PURE__ */ jsx("section", { id: "cocktail-bar", className: "section-padding bg-cream-gradient", children: /* @__PURE__ */ jsxs("div", { className: "section-container", children: [
    /* @__PURE__ */ jsx("h2", { className: "section-title", children: "Cocktail Bar" }),
    /* @__PURE__ */ jsx("div", { className: "gold-accent" }),
    /* @__PURE__ */ jsx("p", { className: "section-subtitle", children: "Aperitivi raffinati, cocktail d'autore e dopocena sotto le stelle, su prenotazione." }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-10 items-center", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: cocktailsImg,
          alt: "Cocktail d'autore al music club NC Blu Roma",
          className: "rounded-2xl shadow-lg w-full object-cover aspect-square",
          loading: "lazy",
          width: 1024,
          height: 1024
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "card-elegant p-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-heading text-lg font-semibold text-navy mb-2", children: "Aperitivo al tramonto" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Inizia la serata con uno spritz o un cocktail della casa, a bordo piscina con vista sul verde." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "card-elegant p-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-heading text-lg font-semibold text-navy mb-2", children: "Cocktail d'autore" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "I nostri bartender creano mix originali con ingredienti freschi e di stagione." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "card-elegant p-6", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-heading text-lg font-semibold text-navy mb-2", children: "Dopocena & Nightlife" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Musica, atmosfera e i migliori drink per chiudere la serata in bellezza." })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-base font-semibold text-gold-dark italic bg-gold-light/40 border-l-4 border-gold rounded-md px-4 py-3", children: [
          "🍸 Il nostro bar è aperto ogni sera per aperitivi, musica dal vivo e dopocena — ",
          /* @__PURE__ */ jsx("strong", { children: "solo su prenotazione" }),
          "."
        ] })
      ] })
    ] })
  ] }) });
}
const musicVideo = "/assets/ncdining-musica-disco-DzTKKdi5.mp4";
const eventsImg = "/assets/ncdining-events-B73GmdvV.jpg";
function MusicaEventiSection() {
  return /* @__PURE__ */ jsx("section", { id: "musica-eventi", className: "section-padding", children: /* @__PURE__ */ jsxs("div", { className: "section-container", children: [
    /* @__PURE__ */ jsx("h2", { className: "section-title", children: "Musica & Eventi" }),
    /* @__PURE__ */ jsx("div", { className: "gold-accent" }),
    /* @__PURE__ */ jsx("p", { className: "section-subtitle", children: "Serate indimenticabili tra musica dal vivo, piano bar e eventi su misura." }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-10 items-center mb-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsx(Music, { className: "w-8 h-8 text-gold-dark" }),
          /* @__PURE__ */ jsx("h3", { className: "font-heading text-2xl font-semibold text-navy", children: "Musica dal Vivo" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-foreground/80 leading-relaxed", children: "Ogni settimana NC BLU si trasforma in un palcoscenico elegante. Le nostre serate con musica dal vivo e piano bar creano un'atmosfera magica che rende la cena un'esperienza completa." }),
        /* @__PURE__ */ jsx("p", { className: "text-foreground/80 leading-relaxed", children: "Musica dal vivo, piano bar e serate disco music, per una notte tra  classici italiani e internazionali: il sottofondo perfetto per una serata speciale a Roma Nord." })
      ] }),
      /* @__PURE__ */ jsx(
        "video",
        {
          src: musicVideo,
          className: "rounded-2xl shadow-lg w-full object-cover aspect-video",
          autoPlay: true,
          muted: true,
          loop: true,
          playsInline: true,
          preload: "metadata"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-10 items-center", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: eventsImg,
          alt: "Evento privato al music club Roma NC Blu bordo piscina",
          className: "rounded-2xl shadow-lg w-full object-cover aspect-video md:order-1",
          loading: "lazy",
          width: 1280,
          height: 720
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "space-y-5 md:order-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsx(PartyPopper, { className: "w-8 h-8 text-gold-dark" }),
          /* @__PURE__ */ jsx("h3", { className: "font-heading text-2xl font-semibold text-navy", children: "Eventi Privati" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-foreground/80 leading-relaxed", children: "NC BLU è la location ideale per i tuoi momenti speciali. Compleanni, battesimi, ricorrenze, cene aziendali — organizziamo tutto con cura, dal menu alla musica." }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4 pt-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsx(Calendar, { className: "w-4 h-4 text-gold-dark" }),
            /* @__PURE__ */ jsx("span", { children: "Compleanni & Feste" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsx(Users, { className: "w-4 h-4 text-gold-dark" }),
            /* @__PURE__ */ jsx("span", { children: "Cene Aziendali" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsx(PartyPopper, { className: "w-4 h-4 text-gold-dark" }),
            /* @__PURE__ */ jsx("span", { children: "Battesimi & Ricorrenze" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsx(Music, { className: "w-4 h-4 text-gold-dark" }),
            /* @__PURE__ */ jsx("span", { children: "Musica su richiesta" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("a", { href: "#contatti", className: "btn-primary-elegant inline-block mt-4", children: "Organizza il tuo evento" })
      ] })
    ] })
  ] }) });
}
const reviews = [
  {
    name: "Laura B.",
    text: "Cena fantastica a bordo piscina. Mozzarella di bufala eccezionale e personale gentilissimo. Ci torneremo sicuramente!",
    stars: 5
  },
  {
    name: "Marco P.",
    text: "Serata con musica dal vivo indimenticabile. Cocktail perfetti, atmosfera elegante ma accogliente. Un gioiello a Roma Nord.",
    stars: 5
  },
  {
    name: "Valentina R.",
    text: "Abbiamo festeggiato il compleanno qui. Organizzazione impeccabile, cibo ottimo e location da sogno. Consigliatissimo!",
    stars: 5
  },
  {
    name: "Andrea F.",
    text: "Frequento il Nettuno per sport e ormai ceno qui quasi ogni sera. Menu proteici top e rapporto qualità/prezzo imbattibile.",
    stars: 5
  }
];
function RecensioniSection() {
  return /* @__PURE__ */ jsx("section", { id: "recensioni", className: "section-padding bg-cream-gradient", children: /* @__PURE__ */ jsxs("div", { className: "section-container", children: [
    /* @__PURE__ */ jsx("h2", { className: "section-title", children: "Cosa Dicono di Noi" }),
    /* @__PURE__ */ jsx("div", { className: "gold-accent" }),
    /* @__PURE__ */ jsx("p", { className: "section-subtitle", children: "Le parole dei nostri ospiti sono il nostro orgoglio più grande." }),
    /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 gap-6", children: reviews.map((r) => /* @__PURE__ */ jsxs("div", { className: "card-elegant p-6", children: [
      /* @__PURE__ */ jsx("div", { className: "flex gap-1 mb-3", children: Array.from({ length: r.stars }).map((_, i) => /* @__PURE__ */ jsx(Star, { className: "w-4 h-4 fill-star text-star" }, i)) }),
      /* @__PURE__ */ jsxs("p", { className: "text-foreground/80 mb-4 italic leading-relaxed", children: [
        '"',
        r.text,
        '"'
      ] }),
      /* @__PURE__ */ jsxs("p", { className: "text-sm font-semibold text-navy", children: [
        "— ",
        r.name
      ] })
    ] }, r.name)) })
  ] }) });
}
const terrazzaImg = "/assets/ncdining-real-terrazza-DEXMs3QF.jpg";
const bordopiscinaImg = "/assets/ncdining-real-bordopiscina-Dity7Tou.jpg";
const foodImg = "/assets/ncdining-food-ClL7wxl6.jpg";
const photos = [
  { src: bordopiscinaImg, alt: "Aperitivo al ristorante bordo piscina Roma NC Blu", span: "md:col-span-2" },
  { src: terrazzaImg, alt: "Terrazza con vista piscina del music club Roma NC Blu", span: "" },
  { src: tavoloImg, alt: "Tavolo a bordo piscina al tramonto da NC Blu Roma", span: "" },
  { src: piscinaImg, alt: "Tavoli sul prato del ristorante bordo piscina Roma NC Blu", span: "md:col-span-2" },
  { src: cocktailsImg, alt: "Cocktail d'autore del music club Roma NC Blu", span: "" },
  { src: foodImg, alt: "Piatti del ristorante NC Blu Roma a Saxa Rubra", span: "" }
];
function GalleriaSection() {
  return /* @__PURE__ */ jsx("section", { id: "galleria", className: "section-padding", children: /* @__PURE__ */ jsxs("div", { className: "section-container", children: [
    /* @__PURE__ */ jsx("h2", { className: "section-title", children: "Galleria" }),
    /* @__PURE__ */ jsx("div", { className: "gold-accent" }),
    /* @__PURE__ */ jsx("p", { className: "section-subtitle", children: "Atmosfere, piatti e momenti indimenticabili al NC BLU." }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: photos.map((p, i) => /* @__PURE__ */ jsx("div", { className: `overflow-hidden rounded-xl ${p.span}`, children: /* @__PURE__ */ jsx(
      "img",
      {
        src: p.src,
        alt: p.alt,
        className: "w-full h-48 md:h-64 object-cover hover:scale-105 transition-transform duration-500",
        loading: "lazy"
      }
    ) }, i)) })
  ] }) });
}
function PrenotaSection() {
  return /* @__PURE__ */ jsx("section", { className: "section-padding bg-navy-gradient", children: /* @__PURE__ */ jsxs("div", { className: "section-container text-center", children: [
    /* @__PURE__ */ jsx("h2", { className: "font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4", children: "Prenota il tuo tavolo" }),
    /* @__PURE__ */ jsx("div", { className: "gold-accent" }),
    /* @__PURE__ */ jsx("p", { className: "text-primary-foreground/80 mb-8 max-w-2xl mx-auto", children: "Chiamaci per prenotare la tua serata al NC BLU pranzo, cena o music club su prenotazione." }),
    /* @__PURE__ */ jsxs(
      "a",
      {
        href: "tel:+393383008421",
        className: "btn-gold text-lg inline-flex items-center gap-2",
        "aria-label": "Prenota chiamando Tony",
        children: [
          /* @__PURE__ */ jsx(Phone, { className: "w-5 h-5" }),
          "Prenota ora"
        ]
      }
    )
  ] }) });
}
function ContattiSection() {
  return /* @__PURE__ */ jsx("section", { id: "contatti", className: "section-padding bg-cream-gradient", children: /* @__PURE__ */ jsxs("div", { className: "section-container", children: [
    /* @__PURE__ */ jsx("h2", { className: "section-title", children: "Contatti & Come Arrivare" }),
    /* @__PURE__ */ jsx("div", { className: "gold-accent" }),
    /* @__PURE__ */ jsx("p", { className: "section-subtitle", children: "Vi aspettiamo a Saxa Rubra — Roma Nord." }),
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center w-12 h-12 rounded-full bg-gold-light shrink-0", children: /* @__PURE__ */ jsx(MapPin, { className: "w-6 h-6 text-gold-dark" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-heading font-semibold text-navy", children: "Dove Siamo" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Via di Quarto Peperino 10, Saxa Rubra, Roma (all'interno del centro sportivo NC Club)" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center w-12 h-12 rounded-full bg-gold-light shrink-0", children: /* @__PURE__ */ jsx(Phone, { className: "w-6 h-6 text-gold-dark" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-heading font-semibold text-navy", children: "Telefono & Prenotazioni" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Tony: 338 -3008421" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center w-12 h-12 rounded-full bg-gold-light shrink-0", children: /* @__PURE__ */ jsx(Clock, { className: "w-6 h-6 text-gold-dark" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-heading font-semibold text-navy", children: "Orari" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Ristorante: 12:30 – 15:00 / 19:30 – 23:00" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Cocktail Bar: 18:00 – 01:00" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center w-12 h-12 rounded-full bg-gold-light shrink-0", children: /* @__PURE__ */ jsx(Car, { className: "w-6 h-6 text-gold-dark" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-heading font-semibold text-navy", children: "Parcheggio" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Ampio parcheggio gratuito gratuito per i nostri ospiti." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "rounded-2xl overflow-hidden shadow-lg h-80 md:h-auto", children: /* @__PURE__ */ jsx(
        "iframe",
        {
          title: "Mappa NC BLU",
          src: "https://maps.google.com/maps?q=Via+di+Quarto+Peperino+10,+Roma,+Italia&t=&z=16&ie=UTF8&iwloc=&output=embed",
          width: "100%",
          height: "100%",
          style: { border: 0, minHeight: "320px" },
          allowFullScreen: true,
          loading: "lazy",
          referrerPolicy: "no-referrer-when-downgrade"
        }
      ) })
    ] })
  ] }) });
}
function Footer() {
  return /* @__PURE__ */ jsx("footer", { className: "bg-navy-gradient py-8 px-4", children: /* @__PURE__ */ jsxs("div", { className: "section-container text-center", children: [
    /* @__PURE__ */ jsx("p", { className: "font-heading text-xl font-semibold text-primary-foreground mb-1", children: "NC Blu" }),
    /* @__PURE__ */ jsx("p", { className: "text-sm text-gold mb-4 italic", children: "Dove gusto e musica si incontrano" }),
    /* @__PURE__ */ jsx("p", { className: "text-sm text-primary-foreground/70 mb-4", children: "Via di Quarto Peperino 10, Saxa Rubra, Roma" }),
    /* @__PURE__ */ jsxs("p", { className: "text-xs text-primary-foreground/50", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " NC Blu. Tutti i diritti riservati. | Plot Studio"
    ] })
  ] }) });
}
function Index() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsx(HeroSection, {}),
    /* @__PURE__ */ jsx(ChiSiamoSection, {}),
    /* @__PURE__ */ jsx(RistoranteSection, {}),
    /* @__PURE__ */ jsx(CocktailBarSection, {}),
    /* @__PURE__ */ jsx(MusicaEventiSection, {}),
    /* @__PURE__ */ jsx(RecensioniSection, {}),
    /* @__PURE__ */ jsx(GalleriaSection, {}),
    /* @__PURE__ */ jsx(PrenotaSection, {}),
    /* @__PURE__ */ jsx(ContattiSection, {}),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  Index as component
};
