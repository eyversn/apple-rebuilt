<h1 align="center">Apple. Reconstruit.</h1>

<p align="center">
  <strong>Chaque page. Chaque défilement. Chaque pixel.</strong><br>
  Une recréation fidèle d’apple.com, conçue de zéro avec React.
</p>

<p align="center">
  <a href="#points-forts">Points forts</a> ·
  <a href="#la-gamme">La gamme</a> ·
  <a href="#fiche-technique">Fiche technique</a> ·
  <a href="#prise-en-main">Prise en main</a>
</p>

<p align="center">
  <sub><a href="README.md">English</a> · <a href="README-ES.md">Español</a> · Français · <a href="README-ZH.md">中文</a></sub>
</p>

<p align="center">
  <img src="./assets/preview-home.png" alt="Aperçu de la page d’accueil d’Apple. Reconstruit." width="900">
</p>

---

## Points forts

### Pensé pour vous sembler familier.
Bannières, grilles de produits, navigation par chapitres et carrousels, recréés section par section d’après le site réel. Le même rythme. La même sobriété.

### Des animations qui suivent vos gestes.
Les scènes apparaissent à l’écran, les chiffres défilent et les sections épinglées réagissent au défilement. Vous préférez moins d’animations ? Elles s’arrêtent. Automatiquement.

### Quinze pages. Un seul système.
Chaque page repose sur le même kit de composants. Une bannière sur Mac se comporte exactement comme une bannière sur iPhone.

### L’App Store, aussi.
Une copie statique de l’App Store sur le web se trouve dans `/app-store/`, accessible depuis Entertainment et le pied de page.

---

## La gamme

| Page | Route |
| :-- | :-- |
| Accueil | `/` |
| Store | `/store` |
| Mac | `/mac` |
| Acheter un MacBook Neo | `/mac/buy-macbook-neo` |
| iPad | `/ipad` |
| iPhone | `/iphone` |
| iPhone 17 Pro | `/iphone/iphone-17` |
| Watch | `/watch` |
| Vision | `/vision` |
| AirPods | `/airpods` |
| TV et maison | `/tv-home` |
| Divertissement | `/entertainment` |
| Accessoires | `/accessories` |
| Assistance | `/support` |
| App Store | `/app-store/` |

---

## Fiche technique

| | |
| :-- | :-- |
| **Framework** | React 19 |
| **Langage** | TypeScript 5.9 |
| **Compilation** | Vite 7 |
| **Routage** | React Router 7 |
| **Styles** | CSS écrit à la main. Grid, Flexbox, variables CSS. |
| **Animations** | `IntersectionObserver` et progression du défilement. Aucune bibliothèque d’animation. |
| **Accessibilité** | Respecte `prefers-reduced-motion`. |
| **Dépendances** | Trois en production. C’est tout. |

---

## Prise en main

```sh
git clone https://github.com/eyversgo/apple-rebuilt.git
cd apple-rebuilt
npm install
npm run dev
```

Sous Windows, il suffit d’ouvrir **`start.bat`**. Il installe le nécessaire et ouvre le site sur `http://127.0.0.1:5211/`.

| Commande | Rôle |
| :-- | :-- |
| `npm run dev` | Lance le serveur de développement. |
| `npm run build` | Vérifie les types et compile pour la production. |
| `npm run preview` | Sert la version de production. |
| `npm run lint` | Analyse le code avec ESLint. |

---

<sub>
Ceci est un projet éducatif indépendant. Il n’est ni affilié à Apple Inc., ni approuvé ou sponsorisé par elle. Apple, le logo Apple, Mac, MacBook, iPad, iPhone, Apple Watch, Apple Vision Pro, AirPods, Apple TV et App Store sont des marques d’Apple Inc., déposées aux États-Unis et dans d’autres pays. Les images, vidéos et textes des produits appartiennent à leurs propriétaires respectifs.
<br><br>
Copyright © 2026 eyversgo. Code publié sous <a href="LICENSE">licence MIT</a>.
</sub>
