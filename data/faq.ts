// Les 4 premières entrées (home: true) s'affichent sur la page d'accueil ; toutes sont sur /faq.
type Q = { home: boolean; q: string; a: string; homeA?: string };
export const faq: Q[] = [
  { home: true, q: "Comment démarrer un projet ?", a: "Remplissez le formulaire « Démarrer un projet » : service, budget, délai et description. Nous revenons vers vous pour discuter de vos besoins et préparer un devis." },
  { home: true, q: "Quels sont les prix et les délais ?", homeA: "Les délais de chaque prestation sont indiqués sur la page Services. Pour connaître le tarif, demandez un devis : la FAQ complète détaille les conditions.", a: "Chaque service affiche son prix standard, son prix de lancement (temporaire) et son délai estimé, de 2 jours pour un post à 14 jours pour The Full Set. Une livraison express, selon disponibilité, coûte 30 % de plus ; elle n'est pas garantie automatiquement." },
  { home: true, q: "Comment se passent les paiements ?", a: "Un acompte de 50 % est demandé avant le début du travail ; le solde est réglé avant la remise des fichiers finaux. Paiement par BaridiMob, CCP ou virement bancaire. Pas de paiement par carte en ligne pour l'instant." },
  { home: true, q: "Combien de révisions sont incluses ?", homeA: "Deux tours de révisions sont généralement inclus, sauf mention contraire sur la prestation. Les conditions complètes sont dans la FAQ.", a: "Deux tours de révisions sont généralement inclus, sauf mention contraire sur le service. Chaque tour supplémentaire coûte 1 000 DZD." },
  { home: false, q: "Comment fonctionne l'offre de lancement ?", a: "Les tarifs de lancement sont une réduction temporaire sur les prix standard. Ils ne sont pas permanents." },
  { home: false, q: "Que contient le Full Set ?", a: "Identité complète, neuf posts, une affiche, un kit Canva modifiable, un mois d'idées de contenu et deux tours de révisions. Livraison estimée : 14 jours." },
  { home: false, q: "Puis-je demander un pack sur mesure ?", a: "Oui. Décrivez votre besoin dans le formulaire et nous composerons une offre adaptée." },
  { home: false, q: "Designez-vous en arabe et en français ?", a: "Le site est en français pour l'instant ; indiquez votre langue préférée dans le formulaire et nous confirmerons ce qui est possible pour votre projet." },
  { home: false, q: "Pouvez-vous monter des Reels avec mes rushes ?", a: "Oui : un Reel jusqu'à 30 secondes, avec vos vidéos, sous-titres et musique." },
  { home: false, q: "Combien coûte un logo ou une identité ?", a: "Le logo est à 5 000 DZD (4 000 DZD au tarif de lancement) et l'identité complète à 20 000 DZD (16 000 DZD au tarif de lancement)." },
];
