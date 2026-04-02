// ─────────────────────────────────────────────────────────
//  FLŌVÉR — SITE CONFIGURATION
//  Professional Modeling Agency Config
// ─────────────────────────────────────────────────────────

export const siteConfig = {
  // ── Brand ────────────────────────────────────────────
  name:             "FLŌVÉR",
  nameDisplay:      "Flōvér",
  tagline:          "The Art of Presence",
  description:
    "Flōvér is a premier modeling agency representing the world's most compelling talent. We curate beauty, embody vision, and define the language of luxury.",
  shortDescription: "Global talent management. Defining the future of fashion and presence.",

  // ── Contact / Social ─────────────────────────────────
  email:     "hello@flover.agency",
  phone:     "+1 (212) 555-0198",
  location:  "Paris — New York — Milan",
  instagram: "https://instagram.com/floveragency",
  twitter:   "https://twitter.com/floveragency",
  linkedin:  "https://linkedin.com/company/floveragency",

  // ── SEO ──────────────────────────────────────────────
  siteUrl:        "https://flover.agency",
  ogImage:        "/og-image.jpg",
  twitterHandle:  "@floveragency",

  // ── Navigation ───────────────────────────────────────
  navLinks: [
    { label: "Talent",    href: "#models"  },
    { label: "Services",  href: "#work"    },
    { label: "Agency",    href: "#about"   },
    { label: "Contact",   href: "#contact" },
  ],

  // ── Hero ─────────────────────────────────────────────
  hero: {
    line1:   "THE ART OF",
    line2:   "PRESENCE",
    // These words are used for the typewriter effect we built
    typewriterWords: ["EDITORIAL", "RUNWAY", "COMMERCIAL", "NEW FACES"],
    subtext: "Where distinctive faces become global icons.",
    cta:     "Explore Roster",
    ctaHref: "#models",
  },

  // ── Models / Talent ──────────────────────────────────
  models: [
    {
      id: 1,
      name:     "Elara Voss",
      category: "Editorial",
      tags:     ["Vogue", "Dior", "Chanel"],
      image:    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&q=80",
    },
    {
      id: 2,
      name:     "Caden Marsh",
      category: "Commercial",
      tags:     ["Nike", "Armani", "H&M"],
      image:    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80",
    },
    {
      id: 3,
      name:     "Sofía Delacroix",
      category: "Runway",
      tags:     ["Valentino", "Givenchy", "LV"],
      image:    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80",
    },
    {
      id: 4,
      name:     "Nico Barrette",
      category: "High Fashion",
      tags:     ["YSL", "Prada", "Fendi"],
      image:    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80",
    },
    {
      id: 5,
      name:     "Amara Osei",
      category: "Editorial",
      tags:     ["W Mag", "Balenciaga", "Loewe"],
      image:    "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=800&q=80",
    },
    {
      id: 6,
      name:     "Theo Langley",
      category: "Commercial",
      tags:     ["Calvin Klein", "BOSS", "Zara"],
      image:    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80",
    },
  ],

  // ── Stats ────────────────────────────────────────────
  stats: [
    { value: "200+", label: "Talents Represented" },
    { value: "18",   label: "Years of Excellence" },
    { value: "60+",  label: "Fashion Houses"      },
    { value: "12",   label: "Global Cities"       },
  ],

  // ── Services ─────────────────────────────────────────
  services: [
    {
      number: "01",
      title: "Editorial & Couture",
      description: "Representing top-tier talent for global fashion weeks, luxury brand campaigns, and high-end magazine cover stories.",
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200"
    },
    {
      number: "02",
      title: "Commercial & Ad",
      description: "Providing versatile, high-energy faces for international commercial campaigns, beauty brands, and lifestyle media.",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200"
    },
    {
      number: "03",
      title: "Scouting & Dev",
      description: "Identifying raw talent worldwide and providing elite-level portfolio building, catwalk training, and career strategy.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200"
    },
    {
      number: "04",
      title: "Digital & Influencer",
      description: "Bridging the gap between fashion and digital presence by representing creators with authentic social authority.",
      image: "https://images.unsplash.com/photo-1529139513477-3235a8d9a13b?q=80&w=1200"
    }
  ],

  // ── About ────────────────────────────────────────────
  about: {
    headline:     "We don't find models. We reveal icons.",
    body:         "Established in 2006, Flōvér is a full-service talent agency built on the belief that beauty is presence, and presence is power. We partner with world-class photographers, creative directors, and luxury houses who understand that the right face doesn't just display a brand—it defines it.",
    founderName:  "Isabelle Forêt",
    founderTitle: "Founder & Creative Director",
  },

  // ── Gallery / Portfolio ───────────────────────────────
  gallery: [
    { src: "/images/purple.webp", label: "Spring / Summer",  sub: "2025 Collection" },
    { src: "/images/group.webp", label: "Editorial",        sub: "Vogue Italia"    },
    { src: "/images/models2.webp", label: "Campaign",         sub: "Balenciaga"      },
    { src: "/images/models.webp", label: "Runway",           sub: "Paris FW"        },
    { src: "/images/asian.webp", label: "Studio Portrait",   sub: "New York"        },
    { src: "/images/men3.webp", label: "Campaign",         sub: "Dior"            },
  ],

  // ── Footer ───────────────────────────────────────────
  footer: {
    copy: `© ${new Date().getFullYear()} Flōvér Agency. All Rights Reserved.`,
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Legal Mentions", href: "/legal"   },
      { label: "Careers",        href: "/careers" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;