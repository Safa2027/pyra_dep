# Google Form PYRA — questions à créer (par le propriétaire du formulaire)

Le code du site ne modifie PAS le Google Form : il faut créer ces questions à la main dans l'éditeur Google Forms.
Titre du formulaire : **Démarrer un projet — PYRA**. Description : « Parlez-nous de votre idée. Nous vous répondrons pour discuter de vos besoins et préparer un devis. »

## Section 1 — Votre besoin
1. **Prestation souhaitée** — Choix multiple (une seule réponse), *obligatoire*. Description : « Choisissez la prestation qui vous intéresse. »
   Options : Logo · Logo + Mini Kit · Identité complète · Kit profil Instagram · Post / Story · Pack de 9 posts · Affiche / Flyer · Design de menu · Montage Reel · Pack de 4 Reels · Contenu mensuel · THE FULL SET · Pack sur mesure · Je ne suis pas sûr(e) : besoin de conseil
2. **Votre projet en quelques mots** — Paragraphe, *obligatoire*. Description : « Ex. : logo et posts Instagram pour un café qui ouvre à Alger en janvier. »

## Section 2 — Votre projet
3. **Nom de la marque ou activité** — Réponse courte, *obligatoire*.
4. **Budget estimé (DZD)** — Réponse courte, facultatif. (Option : validation « Nombre ».)
5. **Date de livraison souhaitée** — Date, facultatif.
6. **Lien d'inspiration** — Réponse courte, facultatif. (Option : validation « Texte > URL ».)

## Section 3 — Vos coordonnées
7. **Nom complet** — Réponse courte, *obligatoire*.
8. **E-mail** — Réponse courte, *obligatoire*. Validation : Texte > E-mail. (Ou activer « Collecter les adresses e-mail » dans Paramètres, mais pas les deux.)
9. **WhatsApp ou téléphone** — Réponse courte, *obligatoire*. Validation conseillée : expression régulière `^[+()\d\s.-]{8,20}$`, message « Saisissez un numéro valide ».
10. **Langue préférée** — Choix multiple, *obligatoire* : Français · العربية / Darija · English
11. **Compte Instagram** — Réponse courte, facultatif.
12. **Consentement** — Cases à cocher, *obligatoire*, une seule option :
    « J'accepte d'être contacté(e) et que ces informations soient utilisées uniquement pour traiter ma demande. »

## Réglages
- Paramètres > Réponses : « Accepter les réponses » activé ; lier à un Google Sheet (onglet Réponses) pour centraliser les demandes.
- Paramètres > Présentation : message de confirmation, par ex. « Merci ! Nous revenons vers vous pour préparer un devis. »
- Envoyer > Lien : copier le lien `…/viewform?usp=header`. Il doit rester accessible sans connexion (ne pas restreindre au domaine).
- Pour pré-remplir la prestation depuis le site : ⋮ > « Obtenir le lien pré-rempli » sur la question 1, puis transmettre le lien (identifiant `entry.…`).
