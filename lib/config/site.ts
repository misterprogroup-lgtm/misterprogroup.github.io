export const siteConfig = {
  name: "NgowaMix",
  slogan: "Le son tradi-moderne ivoirien en un clic",
  description:
    "Plateforme ivoirienne de streaming et de telechargement Premium dediee a la musique tradi-moderne, zouglou et coupe-decale.",
  navItems: [
    { href: "/", label: "Accueil" },
    { href: "/musiques", label: "Musiques" },
    { href: "/artistes", label: "Artistes" },
    { href: "/playlists", label: "Playlists" },
    { href: "/premium", label: "Premium" },
    { href: "/contact", label: "Contact" }
  ],
  legalItems: [
    { href: "/conditions", label: "Conditions" },
    { href: "/confidentialite", label: "Confidentialite" }
  ]
} as const;
