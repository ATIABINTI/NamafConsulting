# Namaf Consulting — Refonte du site vitrine

Refonte en HTML / CSS / JS natifs (aucun framework requis), pensée pour un
site vitrine d'entreprise du secteur minier : les images produits/équipements
sont mises en avant comme éléments principaux de communication.

## Structure des fichiers

```
namaf-consulting/
├── index.html          → Page d'accueil (hero, équipements, à propos, contact)
├── actualites.html      → Page Actualités + espace admin de publication
├── css/
│   └── style.css        → Système de design complet (couleurs, typo, composants)
├── js/
│   ├── main.js           → Menu mobile, animations au scroll, lien actif
│   └── actualites.js     → Logique de publication des actualités (voir plus bas)
└── README.md
```

Aucune dépendance à installer : ouvrez simplement `index.html` dans un
navigateur, ou déployez le dossier tel quel sur n'importe quel hébergement
(y compris l'hébergement WordPress actuel, en remplaçant le thème par ces
fichiers, ou un hébergement statique comme Netlify/Vercel/OVH).

## Direction visuelle

- **Palette** : calée sur les couleurs exactes du logo Namaf Consulting — vert `#2DD700` (texte "NAMAF") et bleu `#388AFF` (globe du logo) en accents, sur fond anthracite/acier (proche du `#1c2325` déjà utilisé par l'ancien site). Le texte reste en clair (`#F1EEE7`) pour un bon contraste.
- **Typographies** : Oswald (titres, esprit plaque signalétique / gravure
  industrielle), Work Sans (texte courant), IBM Plex Mono (données, dates,
  légendes techniques — chargées via Google Fonts).
- **Élément signature** : le bandeau à rayures jaune/anthracite (`.hazard-divider`)
  qui reprend le motif des rubans de signalisation de chantier, utilisé comme
  séparateur de sections.
- **Cartes produits** (`.plate`) : conçues comme des plaques signalétiques
  d'équipement — la photo occupe tout l'espace, un tag façon étiquette
  indique la catégorie.

### Remplacer les images

Toutes les zones photo sont actuellement des **placeholders visuels** (fond
gris avec texte explicatif, ex. « Photo : concasseur mobile »), volontairement
sans photo générique de banque d'images. Pour chaque `.img-placeholder` ou
`.hero-media`, remplacez le `<div>` par une vraie balise `<img src="..." alt="...">`
avec vos photos d'équipements, d'ateliers et de chantiers — c'est ce qui rendra
le site réellement convaincant pour un site B2B industriel.

## Page Actualités : comment ça marche

### Version actuelle (démo, sans serveur)

- Les actualités sont stockées dans le **localStorage du navigateur**
  (`js/actualites.js`), avec 3 articles d'exemple au premier chargement.
- Un espace admin en bas de la page `actualites.html` permet de se connecter
  avec un mot de passe (`namaf2026` par défaut, modifiable dans
  `js/actualites.js`, constante `ADMIN_PASSWORD`) puis de **publier, modifier
  et supprimer** des actualités via un formulaire.
- ⚠️ **Limites importantes à connaître** :
  - Les actualités publiées ne sont visibles que **sur le navigateur/ordinateur
    qui les a publiées** — un autre visiteur ne les verra pas.
  - Le mot de passe est stocké en clair dans le code JavaScript : n'importe
    qui peut le lire en inspectant le fichier. Ce n'est **pas une sécurité
    réelle**, seulement une démonstration d'interface.
  - Cette version convient pour tester l'ergonomie et valider le design, pas
    pour une mise en ligne publique définitive.

### Passer en production (recommandé)

Pour que les actualités publiées par l'admin soient visibles par tous les
visiteurs, il faut un vrai backend. Options les plus simples, du plus rapide
au plus complet :

1. **Firebase (Firestore + Authentication)** — gratuit pour un petit volume,
   aucune infrastructure à gérer, connexion admin sécurisée en quelques
   lignes de JS. Remplace `localStorage` par des appels Firestore dans
   `actualites.js`.
2. **Un petit backend Node.js/Express + base de données** (SQLite/PostgreSQL)
   avec une route protégée par mot de passe/JWT pour créer/modifier/supprimer
   des actualités, et une route publique pour les lister.
3. **Réutiliser WordPress en mode "headless"** : si le site reste hébergé sur
   WordPress, on peut garder son back-office (déjà multi-utilisateurs et
   sécurisé) et faire consommer son API REST (`/wp-json/wp/v2/posts`) par
   `actualites.html` à la place du localStorage.

Je peux construire n'importe laquelle de ces trois options si vous voulez
aller jusqu'à la mise en ligne réelle — dites-moi simplement où le site est
hébergé aujourd'hui (WordPress a été détecté sur la version actuelle du
site) et je pars de là.

## Prochaines étapes suggérées

- Remplacer tous les placeholders par de vraies photos (équipements, ateliers,
  équipe, chantiers).
- Brancher le formulaire de contact de `index.html` à un vrai service d'envoi
  (ex. Formspree, EmailJS, ou route backend dédiée).
- Choisir et implémenter l'une des options de backend ci-dessus pour les
  actualités.
