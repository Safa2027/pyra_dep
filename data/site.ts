// Source unique des coordonnées et réglages. Remplacer les PLACEHOLDER avant mise en ligne.
export const site = {
  name: "PYRA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  title: "PYRA — Studio de design graphique & identité visuelle",
  description: "PYRA crée des identités visuelles distinctives, des designs pour les réseaux sociaux et des Reels pour les marques qui veulent sortir du lot.",
  tagline: "Unexpected ideas, artfully directed.",
  email: "pyra.design.agency@gmail.com",
  instagram: "https://instagram.com/PLACEHOLDER",
  whatsapp: "", // ex: https://wa.me/213XXXXXXXXX — vide = bouton masqué
  // "formspree" (défaut) ou "appsscript" (Google Apps Script → Google Sheet)
  formProvider: (process.env.NEXT_PUBLIC_FORM_PROVIDER === "appsscript" ? "appsscript" : "formspree") as "appsscript" | "formspree",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "",
  nav: [
    { label: "Work", href: "/#work" }, { label: "Services", href: "/services" },
    { label: "Studio", href: "/#studio" }, { label: "FAQ", href: "/#faq" }, { label: "Contact", href: "/contact" },
  ],
};
export const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\u202f/g, " ") + " DZD";
