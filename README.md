# PYRA — site vitrine (Next.js 14, App Router)

## Démarrer
```bash
npm install
cp .env.example .env.local
npm run dev      # http://localhost:3000
npm run build    # build de production
```

## Variables d'environnement
- `NEXT_PUBLIC_FORM_PROVIDER` — `appsscript` ou `formspree`.
- `NEXT_PUBLIC_FORM_ENDPOINT` — URL de réception (l'ancienne `NEXT_PUBLIC_FORMSPREE_ENDPOINT` reste lue). Vide : repli par e-mail, aucun faux succès.
- `NEXT_PUBLIC_SITE_URL` — URL de production.

## Google Sheet (Apps Script)
Le site reste sans serveur ; le script Apps Script déployé est un petit point de réception côté Google.
1. Créer un Google Sheet, puis Extensions > Apps Script. Coller `apps-script/Code.gs`.
2. Déployer > Nouveau déploiement > Application Web : exécuter en tant que « moi », accès « tout le monde ». Autoriser les permissions (Sheets, et Mail si notifications).
3. Copier l'URL `/exec` dans `NEXT_PUBLIC_FORM_ENDPOINT`, avec `NEXT_PUBLIC_FORM_PROVIDER=appsscript` (local `.env.local` et Vercel).
4. Après toute modification du script : Déployer > Gérer les déploiements > nouvelle version.
5. Notifications e-mail (optionnel) : Paramètres du projet > Propriétés du script > `NOTIFY_EMAIL`.
6. Test : envoyer une vraie demande depuis le site déployé ; vérifier une nouvelle ligne dans l'onglet « Demandes » (17 colonnes créées automatiquement), un Request ID unique, et l'e-mail si activé.
Le script revalide tous les champs, ignore les robots (champ piège), limite à une demande par e-mail toutes les 30 s et neutralise les formules. Tenir `SERVICES` à jour si `data/services.ts` change.
Alternative : Formspree avec son intégration Google Sheets (selon votre offre).

## Comportement du formulaire
- Sans endpoint : le formulaire reste visible avec un avertissement ; à l'envoi, un e-mail pré-rempli est proposé et aucun succès n'est affiché.
- Présélection : `/contact?service=<id>` (identifiant validé). Tous les boutons de prestation utilisent ce lien.
- Catalogue complet : `/services` (Full Set : `/services#full-set`).

## Où modifier quoi
- Coordonnées, navigation, WhatsApp : `data/site.ts` (remplacer les `PLACEHOLDER`).
- Prix : `data/services.ts` (source unique). Projets : `data/projects.ts`. FAQ : `data/faq.ts`.
- Logo officiel : déposer dans `public/brand/` et remplacer `components/Logo.tsx`. Favicon : `app/icon.svg`. Image de partage : `public/brand/og.png` (1200×630).

## Déploiement Vercel
Importer le dépôt sur vercel.com, ajouter les deux variables d'environnement, déployer. Aucun serveur personnalisé requis.

## Page /contact
Le formulaire est sur `/contact` (menu « Démarrer un projet »). L'accueil n'a qu'un bandeau d'appel vers cette page. E-mail du studio : `data/site.ts` (`pyra.design.agency@gmail.com`). Pour les notifications Apps Script, mettre la propriété de script `NOTIFY_EMAIL` à cette adresse.

## Assets à remplacer
Les 4 visuels de `public/projects/{cafe,boutique,waqar,aura}/` (`cover.jpg` = couverture recadrée, `board.jpg` = planche complète) sont des images de **référence provisoires créées par des tiers** (la planche Luné affiche même l'e-mail d'un autre designer). Ne pas les publier comme travaux PYRA : remplacer par des visuels PYRA, puis retirer `provisional: true` dans `data/projects.ts`. Le projet « fitness » n'a pas d'image : sa couverture est typographique.
