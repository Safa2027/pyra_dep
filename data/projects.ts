// Projets concept. Les visuels `cover`/`board` sont des images de RÉFÉRENCE PROVISOIRES fournies par le studio :
// ils ne sont pas des réalisations PYRA (voir `provisional`). Remplacer par des visuels PYRA, puis retirer `provisional`.
export type Project = {
  slug: string; title: string; industry: string; services: string[]; blurb: string; summary: string; objective: string; problem: string;
  direction: string; palette: string[]; fonts: string[]; mockups: string[]; colors: [string, string, string];
  cover?: string; coverPos?: string; board?: string; provisional?: boolean;
};
export const projects: Project[] = [
  { slug: "cafe", title: "Luné", industry: "Café · glaces · thé", services: ["Identité", "Packaging", "Menu", "Gobelets", "Posts Instagram"],
    blurb: "Un café chaleureux, tout en rondeur.", summary: "Une identité joyeuse pour un lieu de petites douceurs : glaces, thé et café.",
    objective: "Donner à un café de quartier une identité reconnaissable en un coup d'œil, du gobelet au feed Instagram.",
    problem: "Les cafés se ressemblent : même vocabulaire visuel, aucune mémorisation. Il fallait un univers à la fois chaleureux et distinctif.",
    direction: "Orange vif et brun chocolat, mascotte souriante, formes organiques de feuilles et motifs dédiés aux produits.",
    palette: ["#4B2E20", "#E4711F", "#F5A55A", "#FFF5EE"], fonts: ["Nunito", "Poppins"], mockups: ["Packaging", "Menu", "Gobelets", "Enseigne", "Carte de remerciement", "Post Instagram"],
    colors: ["#E4711F", "#4B2E20", "#FFF5EE"], cover: "/projects/cafe/cover.jpg", coverPos: "25% 50%", board: "/projects/cafe/board.jpg", provisional: true },
  { slug: "boutique", title: "Velora", industry: "Boutique mode", services: ["Identité", "Typographie", "Packaging", "Étiquettes", "Templates sociaux"],
    blurb: "L'élégance dans chaque détail.", summary: "Une identité de mode haut de gamme, du sac à l'étiquette en passant par la vitrine.",
    objective: "Installer un ton éditorial et premium pour une boutique de prêt-à-porter.",
    problem: "Une boutique sans signature visuelle forte ne justifie pas ses prix : tout doit dire le soin apporté aux détails.",
    direction: "Bordeaux profond, rose poudré et beige, serif élégant, grandes marges et dorures discrètes.",
    palette: ["#7A1F2B", "#D9BBA6", "#F2E8DD", "#1A1A1A", "#8B7566"], fonts: ["Playfair Display"], mockups: ["Sac et étiquette", "Boîte cadeau", "Vitrine", "Templates sociaux"],
    colors: ["#7A1F2B", "#F2E8DD", "#1A1A1A"], cover: "/projects/boutique/cover.jpg", board: "/projects/boutique/board.jpg", provisional: true },
  { slug: "waqar", title: "Waqar", industry: "Mode · réseaux sociaux", services: ["Direction artistique", "Posts Instagram", "Typographie arabe"],
    blurb: "Une grille sociale bordeaux et crème.", summary: "Un système de posts bilingue pour une marque d'abayas, pensé pour une grille Instagram cohérente.",
    objective: "Créer une grille de publications reconnaissable, qui met en valeur les modèles et la typographie arabe.",
    problem: "Des publications disparates diluent l'image de marque : il fallait un cadre commun sans uniformiser les looks.",
    direction: "Alternance de fonds bordeaux et crème, grands titres calligraphiques et photographies recadrées en pied.",
    palette: ["#6B2335", "#F3E6D8", "#C9A48A"], fonts: ["Calligraphie arabe", "Sans latin"], mockups: ["Grille de 9 posts", "Logo bilingue"],
    colors: ["#6B2335", "#F3E6D8", "#C9A48A"], cover: "/projects/waqar/cover.jpg", board: "/projects/waqar/board.jpg", provisional: true },
  { slug: "aura", title: "The Aura", industry: "Boutique mode", services: ["Logo", "Papeterie", "Packaging", "Étiquettes"],
    blurb: "Un monogramme tissé, rose et noir.", summary: "Un logo-monogramme décliné en gaufrage, cartes, sacs et étiquettes.",
    objective: "Concevoir un signe mémorable et un système de marque sobre pour une boutique d'abayas.",
    problem: "Une jeune marque a besoin d'un symbole simple qui fonctionne en gaufrage comme sur un sac.",
    direction: "Vieux rose, crème et noir ; monogramme entrelacé et typographie fine et aérée.",
    palette: ["#BA8383", "#F2E3D1", "#000000"], fonts: ["Mak Light", "Belianty Elesha", "Century Gothic"], mockups: ["Logo gaufré", "Cartes de visite", "Sacs", "Étiquette"],
    colors: ["#BA8383", "#000000", "#F2E3D1"], cover: "/projects/aura/cover.jpg", board: "/projects/aura/board.jpg", provisional: true },
  { slug: "fitness", title: "Volt Gym", industry: "Fitness", services: ["Identité", "Affiches de campagne", "Visuels sociaux"],
    blurb: "Une salle qui parle fort.", summary: "Une identité et une campagne d'ouverture lisibles de loin.",
    objective: "Créer une campagne d'ouverture lisible de loin et déclinable en posts et stories.",
    problem: "Les salles de sport misent sur les mêmes clichés ; il fallait une voix directe et reconnaissable.",
    direction: "Blocs olive acide sur noir, chiffres géants, slogans courts et directs.",
    palette: ["#252522", "#D5D96C", "#E7D8C4"], fonts: ["Archivo Black", "DM Sans", "Space Mono"], mockups: ["Affiche 50×70", "Série de stories", "Carte d'abonnement"],
    colors: ["#252522", "#D5D96C", "#D95D39"] },
];
