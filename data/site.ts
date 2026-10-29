// Source unique des coordonnées et réglages. Remplacer les PLACEHOLDER avant mise en ligne.
// URL officielle du Google Form. NEXT_PUBLIC_GOOGLE_FORM_URL ne la remplace que si c'est une URL Google Forms valide
// (et l'ancien paramètre usp=publish-editor, réservé à l'éditeur, est corrigé en usp=header).
const DEFAULT_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdeVOo9kgfIFy7EzAcYaWenABXMcBYM3sA-d7qVw1gqRva6Aw/viewform?usp=header";
export const isFormUrl = (u?: string): u is string => {
  try { const x = new URL(u ?? ""); return x.protocol === "https:" && ((x.hostname === "docs.google.com" && x.pathname.startsWith("/forms/")) || x.hostname === "forms.gle"); } catch { return false; }
};
const envForm = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL?.trim();
const GOOGLE_FORM_URL = isFormUrl(envForm) ? envForm.replace("usp=publish-editor", "usp=header") : DEFAULT_FORM_URL;

export const site = {
  name: "PYRA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  title: "PYRA — Studio de design graphique & identité visuelle",
  description: "PYRA crée des identités visuelles distinctives, des designs pour les réseaux sociaux et des Reels pour les marques qui veulent sortir du lot.",
  tagline: "Unexpected ideas, artfully directed.",
  email: "pyra.design.agency@gmail.com",
  instagram: "https://www.instagram.com/_madebypyra/", instagramHandle: "@_madebypyra",
  phone: "+21355555555", whatsapp: "https://wa.me/21355555555",
  // Contact : "googleform" (actuel, temporaire) ou "custom" (formulaire intégré + Apps Script/Formspree).
  contactMode: (process.env.NEXT_PUBLIC_CONTACT_MODE === "custom" ? "custom" : "googleform") as "googleform" | "custom",
  googleFormUrl: GOOGLE_FORM_URL,
  // "formspree" (défaut) ou "appsscript" (Google Apps Script → Google Sheet)
  formProvider: (process.env.NEXT_PUBLIC_FORM_PROVIDER === "appsscript" ? "appsscript" : "formspree") as "appsscript" | "formspree",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "",
  nav: [
    { label: "Projets", href: "/#work" }, { label: "Services", href: "/services" },
    { label: "Studio", href: "/#studio" }, { label: "FAQ", href: "/faq" }, { label: "Contact", href: "/contact" },
  ],
};
export const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\u202f/g, " ") + " DZD";

