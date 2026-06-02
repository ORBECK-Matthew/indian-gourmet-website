# 🍽️ Restaurant Template — Next.js

Template de site vitrine pour restaurant, construit avec **Next.js 15**, **Tailwind CSS** et **next-intl** (internationalisation français / anglais).

---

## Stack technique

- [Next.js 15](https://nextjs.org) — App Router
- [Tailwind CSS](https://tailwindcss.com)
- [next-intl](https://next-intl-docs.vercel.app) — i18n (fr / en)
- [Cal.com](https://cal.com) — système de réservation

---

## Démarrage rapide

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

---

## Fichiers à modifier pour personnaliser le site

### 1. Informations du restaurant — `config/restaurant.json`

Le point d'entrée central. Il contient toutes les données structurées du restaurant :

```json
{
  "meta": {
    "name": "Nom du restaurant",
    "description": "Description courte"
  },
  "contact": {
    "phone": "01 23 45 67 89",
    "phoneBtn": "+33123456789",
    "address": "12 rue Exemple, 75001 Paris"
  },
  "social": {
    "instagram": "https://instagram.com/...",
    "facebook": "https://facebook.com/..."
  },
  "hours": {
    "monday": {
      "periods": [
        { "open": "11:00", "close": "13:30" },
        { "open": "18:00", "close": "22:00" }
      ]
    },
    "tuesday": { "periods": [...] },
    "saturday": null,
    "sunday": null
  }
}
```

> Mettre `null` pour un jour de fermeture.

---

### 2. Contenu textuel & copywriting

Les fichiers de messages contiennent **tous les textes affichés** sur le site (titres, descriptions, labels, boutons, mentions légales…). Il faut les adapter au restaurant concerné.

| Fichier            | Langue   |
| ------------------ | -------- |
| `messages/fr.json` | Français |
| `messages/en.json` | Anglais  |

Ces fichiers sont organisés par section : `hero`, `about`, `menu`, `reservation`, `testimonials`, `contact`, `footer`, `notFound`, etc.

---

### 3. Menu du restaurant

| Fichier            | Langue   |
| ------------------ | -------- |
| `lib/menu/fr.json` | Français |
| `lib/menu/en.json` | Anglais  |

Chaque entrée suit ce format :

```json
{
  "category": "Entrées",
  "items": [
    {
      "name": "Nom du plat",
      "description": "Description courte",
      "price": "12"
    }
  ]
}
```

> Les deux fichiers doivent rester synchronisés (mêmes plats, même structure, langues différentes).

---

### 4. Images — `public/images/`

Remplacer chaque fichier en conservant exactement le même nom et le même format :

| Fichier       | Utilisation                               |
| ------------- | ----------------------------------------- |
| `hero.jpg`    | Image principale, section hero            |
| `dish.jpg`    | Plat mis en avant (section about ou menu) |
| `entree.jpg`  | Illustration des entrées                  |
| `dessert.jpg` | Illustration des desserts                 |
| `logo.png`    | Logo du restaurant (navbar, footer)       |

> Dimensions recommandées : `hero.jpg` en 1920×1080 minimum, les autres en 800×600 minimum. Privilégier des fichiers optimisés (WebP accepté si renommé en `.jpg`).

---

### 5. Couleurs & typographie — `app/globals.css`

Toutes les variables de design sont centralisées dans `:root`. Modifier ces valeurs pour adapter l'identité visuelle du restaurant.

```css
:root {
  /* Couleur principale (boutons, accents) */
  --brand-primary: oklch(0.68 0.17 32);
  --brand-primary-hover: oklch(0.62 0.17 32);

  /* Surfaces & arrière-plans */
  --brand-surface: oklch(0.17 0.02 18);
  --brand-surface-alt: oklch(0.23 0.03 22);

  /* Typographies */
  --brand-font-heading: var(--font-playfair), "Georgia", serif;
  --brand-font-body: var(--font-inter), ui-sans-serif, system-ui, sans-serif;

  /* Couleurs spécifiques au menu */
  --menu-bg: #fdfaf6;
  --menu-accent: #8b1a1a;
  --menu-text: #1a1008;
}
```

> Les couleurs utilisent le format [OKLCH](https://oklch.com) pour une meilleure cohérence perceptuelle. L'outil [oklch.com](https://oklch.com) permet de les choisir visuellement.

Pour changer la police de titre, remplacer `var(--font-playfair)` par la variable de la font choisie dans `app/layout.tsx`.

---

## Structure du projet

```
├── app/
│   ├── [locale]/           # Routes i18n (fr, en)
│   │   ├── layout.tsx      # Layout principal avec providers
│   │   ├── page.tsx        # Page d'accueil
│   │   └── not-found.tsx   # Page 404 localisée
│   ├── not-found.tsx       # Page 404 racine (hors locale)
│   └── globals.css         # Variables CSS & styles globaux
├── config/
│   └── restaurant.json     # ← Données du restaurant
├── messages/
│   ├── fr.json             # ← Textes français
│   └── en.json             # ← Textes anglais
├── lib/
│   └── menu/
│       ├── fr.json         # ← Menu français
│       └── en.json         # ← Menu anglais
└── public/
    └── images/             # ← Images du restaurant
```

---

## Déploiement

La manière la plus simple de déployer ce projet est d'utiliser [Vercel](https://vercel.com) :

1. Pousser le projet sur GitHub
2. Importer le dépôt sur [vercel.com/new](https://vercel.com/new)
3. Vercel détecte automatiquement Next.js — cliquer sur **Deploy**

Consulter la [documentation de déploiement Next.js](https://nextjs.org/docs/app/building-your-application/deploying) pour d'autres options (Docker, VPS, etc.).
