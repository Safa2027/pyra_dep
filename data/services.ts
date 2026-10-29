// Source unique des prix (DZD). Les prix de lancement sont temporaires.
export type Service = { id: string; name: string; standard: number; launch: number; includes: string; delivery: string };
export const services: Service[] = [
  { id: "logo", name: "Logo", standard: 5000, launch: 4000, includes: "Logo principal, icône, fichiers PNG et SVG.", delivery: "5 jours" },
  { id: "logo-mini-kit", name: "Logo + Mini Kit", standard: 9000, launch: 7200, includes: "Logo, palette, deux polices, mini guide d'une page.", delivery: "7 jours" },
  { id: "full-identity", name: "Identité complète", standard: 20000, launch: 16000, includes: "Suite de logos, palette, typographie, guide PDF, trois templates sociaux.", delivery: "10 jours" },
  { id: "instagram-kit", name: "Kit profil Instagram", standard: 3000, launch: 2400, includes: "Photo de profil, cinq covers de stories à la une, texte de bio.", delivery: "3 jours" },
  { id: "post", name: "Post / Story", standard: 1500, launch: 1200, includes: "Un post ou une story designé.", delivery: "2 jours" },
  { id: "pack-9-posts", name: "Pack de 9 posts", standard: 9000, launch: 7200, includes: "Neuf posts dans un style visuel cohérent.", delivery: "7 jours" },
  { id: "poster", name: "Affiche / Flyer", standard: 2500, launch: 2000, includes: "PDF prêt pour l'impression.", delivery: "3 jours" },
  { id: "menu", name: "Design de menu", standard: 5000, launch: 4000, includes: "Menu designé pour café ou restaurant.", delivery: "5 jours" },
  { id: "reel", name: "Montage Reel", standard: 3500, launch: 2800, includes: "Un Reel jusqu'à 30 s, avec vos rushes, sous-titres et musique.", delivery: "3 jours" },
  { id: "pack-4-reels", name: "Pack de 4 Reels", standard: 12000, launch: 9600, includes: "Quatre Reels jusqu'à 30 s dans un style cohérent.", delivery: "7 jours" },
  { id: "monthly", name: "Contenu mensuel", standard: 30000, launch: 24000, includes: "Huit posts, quatre Reels, templates de stories.", delivery: "Mensuel" },
];
export const fullSet = {
  id: "full-set", name: "THE FULL SET", standard: 25000, launch: 20000, delivery: "14 jours",
  includes: ["Identité de marque complète", "Neuf posts réseaux sociaux", "Une affiche", "Kit Canva modifiable", "Un mois d'idées de contenu", "Deux tours de révisions"],
};

// Familles affichées sur la home ; les prix « à partir de » sont calculés depuis `services`.
export const families = [
  { id: "brand", name: "Brand Identity", desc: "Logo, palette, typographie : le socle visuel de votre marque.", forWho: "Commerces et marques émergentes sans identité claire.", solves: "Une marque qui ressemble à toutes les autres et manque de cohérence.", ids: ["logo", "logo-mini-kit", "full-identity"] },
  { id: "social", name: "Social Design", desc: "Posts, affiches, menus : un style cohérent partout où l'on vous voit.", forWho: "Cafés, restaurants, boutiques et créateurs qui publient régulièrement.", solves: "Des publications disparates : un style unique et des fichiers prêts à publier ou imprimer.", ids: ["instagram-kit", "post", "pack-9-posts", "poster", "menu"] },
  { id: "motion", name: "Motion & Content", desc: "Reels et contenu mensuel montés à partir de vos propres images.", forWho: "Marques qui filment, ou peuvent filmer, leurs produits ou leur lieu.", solves: "Des vidéos brutes inutilisées, transformées en Reels courts avec sous-titres et musique.", ids: ["reel", "pack-4-reels", "monthly"] },
];
export const startingPrice = (ids: string[]) => Math.min(...services.filter((s) => ids.includes(s.id)).map((s) => s.launch));

export const blurbs: Record<string, string> = {
  "logo": "Un logo net, mémorable, prêt à l'emploi.", "logo-mini-kit": "Le logo et les règles minimales pour rester cohérent.",
  "full-identity": "Un système de marque complet, documenté et décliné.", "instagram-kit": "Un profil Instagram qui se reconnaît au premier regard.",
  "post": "Un visuel unique, pensé pour arrêter le scroll.", "pack-9-posts": "Une grille de neuf posts au style cohérent.",
  "poster": "Une affiche ou un flyer prêt pour l'imprimeur.", "menu": "Un menu lisible, à l'image de votre lieu.",
  "reel": "Un Reel dynamique monté avec vos images.", "pack-4-reels": "Quatre Reels dans un même style.", "monthly": "Un mois de contenu régulier, sans y penser.",
};
export const serviceOptions = [...services.map((s) => ({ id: s.id, name: s.name })), { id: fullSet.id, name: fullSet.name }, { id: "custom", name: "Pack sur mesure" }, { id: "advice", name: "Je ne suis pas sûr(e) : besoin de conseil" }];
// Lien vers le formulaire avec présélection (identifiant validé côté formulaire).
export const serviceHref = (id: string) => `/contact?service=${encodeURIComponent(id)}`;
