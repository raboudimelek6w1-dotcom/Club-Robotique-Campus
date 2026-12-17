# Club Robotique Campus

Site web multi-pages développé pour le **Club Robotique Campus**, incluant l'accueil, la galerie des projets et une page de contact interactive avec gestion du thème sombre/clair et menu de navigation responsive.

## Fonctionnalités

- **Navigation responsive :** barre de navigation avec menu burger (`#burger-btn` / `#nav-links`) adaptable aux différents écrans.
- **Mode Sombre / Mode Clair :** bascule d'affichage (`#theme-toggle`) avec conservation du choix de l'utilisateur via `localStorage` et palette sombre contrastée.
- **Page Galerie :** présentation des projets et accès rapide vers la page de contact.
- **Page Contact (`contact.html`) :** carte d'information, sélection du sujet (`Question`, `Collaboration`, `Contact général`), validation des champs et message de confirmation dynamique en JavaScript.

## Technologies utilisées

- **HTML5** : structure des pages (`index.html`, `galerie.html`, `contact.html`)
- **CSS3** : mise en page, flexbox, états actifs, mode sombre et alignement centré du pied de page
- **JavaScript (Vanilla JS)** : gestion du thème, menu mobile et validation du formulaire de contact
- **Git & GitHub** : versioning et publication du projet

## Structure du projet

```text
.
├── index.html
├── galerie.html
├── contact.html
├── stylecon.css
├── script.js
├── shared/
│   └── js/
│       └── main.js
└── README.md