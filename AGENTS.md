<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# CLAUDE.md — Restaurant Template

Ce projet est un **template Next.js 15** pour créer des sites vitrines de restaurant.
Quand l'utilisateur démarre une nouvelle session, ton rôle principal est de l'aider à
**personnaliser ce template pour un restaurant spécifique** en modifiant uniquement les
fichiers de configuration, de contenu et d'assets — sans toucher à l'architecture.

---

## Stack & conventions

- **Next.js 15** App Router, TypeScript strict
- **Tailwind CSS** — pas de style inline sauf pour les variables CSS dynamiques
- **next-intl** — toute chaîne visible doit passer par `useTranslations()`, jamais en dur dans les composants
- **Couleurs** en format OKLCH dans `app/globals.css`
- Composants dans `components/`, logique dans `lib/`, données dans `config/` et `messages/`

---

## Fichiers à modifier pour un nouveau restaurant

Quand l'utilisateur te demande de créer ou adapter le site pour un nouveau restaurant,
modifie **uniquement ces fichiers** dans cet ordre :

### Étape 1 — Données structurées

**`config/restaurant.json`**

- `meta.name`, `meta.description`
- `contact.phone`, `contact.phoneBtn` (format international), `contact.address`
- `social.instagram`, `social.facebook` (supprimer les clés absentes plutôt que laisser des URLs vides)
- `hours` : chaque jour a `{ "periods": [{ "open": "HH:MM", "close": "HH:MM" }] }` ou `null` si fermé

### Étape 2 — Contenu textuel

**`messages/fr.json`** puis **`messages/en.json`**

- Adapter le copywriting de chaque section : `hero`, `about`, `menu`, `reservation`, `testimonials`, `contact`, `footer`
- Conserver toutes les clés existantes — ne jamais en supprimer
- Le ton doit correspondre au positionnement du restaurant (gastronomique, bistrot, fast-casual…)
- Si l'utilisateur ne fournit pas la version anglaise, proposer une traduction fidèle au ton

### Étape 3 — Menu

**`lib/menu/fr.json`** et **`lib/menu/en.json`**

- Même structure dans les deux fichiers, noms et descriptions traduits
- Format d'un item : `{ "name": "...", "description": "...", "price": "12" }` (price en string, sans symbole)
- Regrouper par catégories : Entrées, Plats, Desserts, Boissons (adapter selon le restaurant)

### Étape 4 — Identité visuelle

**`app/globals.css`** (variables `:root`)

- `--brand-primary` : couleur principale (boutons, accents) — format OKLCH
- `--brand-surface` : couleur de fond sombre
- `--brand-font-heading` : police de titre (modifier aussi l'import dans `app/layout.tsx`)
- `--menu-accent`, `--menu-bg`, `--menu-text` : couleurs spécifiques à la section menu

### Étape 5 — Images

**`public/images/`** — remplacer en conservant exactement ces noms de fichiers :

- `hero.jpg` — image principale (1920×1080 min)
- `dish.jpg` — plat mis en avant
- `entree.jpg` — illustration entrées
- `dessert.jpg` — illustration desserts
- `logo.png` — logo (fond transparent recommandé)

---

## Comportement attendu de l'agent

### Quand l'utilisateur dit "crée-moi le site pour [Restaurant X]"

1. **Demander les informations manquantes** avant de commencer :
   - Nom, adresse, téléphone, réseaux sociaux
   - Horaires d'ouverture
   - Type de cuisine et positionnement (gastronomique / bistrot / etc.)
   - Menu (catégories et plats) — si absent, générer un menu fictif cohérent et le signaler
   - Palette de couleurs souhaitée ou couleur dominante de l'identité visuelle

2. **Modifier les fichiers dans l'ordre** des étapes ci-dessus

3. **Toujours modifier fr.json et en.json en même temps** — ne jamais laisser une langue en retard

4. **Pour les couleurs OKLCH** : si l'utilisateur donne un hex (#8b1a1a), convertir en OKLCH
   avant d'écrire dans le CSS. Outil de référence : https://oklch.com

5. **Ne pas toucher** à ces fichiers sauf demande explicite :
   - Composants dans `components/`
   - `app/[locale]/layout.tsx` (sauf changement de police)
   - `middleware.ts`
   - `i18n/routing.ts`
   - Fichiers de configuration (`next.config.ts`, `tailwind.config.ts`, etc.)

---

## Commandes utiles

```bash
npm run dev          # Démarrage en développement
npm run build        # Build de production
npm run lint         # Vérification ESLint
```

---

## Erreurs fréquentes à éviter

- **Clé i18n manquante** : si tu ajoutes une clé dans `fr.json`, l'ajouter aussi dans `en.json`
- **Prix avec symbole** : le `€` est ajouté par le composant, mettre uniquement le nombre en string dans le JSON
- **Jour fermé** : mettre `null` et non `{ "periods": [] }` dans `restaurant.json`
- **Texte en dur** : ne jamais écrire du texte visible directement dans un composant `.tsx`
- **`phoneBtn`** : doit être au format international sans espaces (ex: `+33123456789`)

---

## Exemple de session type

```
Utilisateur : "Crée le site pour La Bella Napoli, restaurant italien à Lyon"

Agent :
1. Demande : adresse exacte, téléphone, horaires, réseaux, menu, couleurs
2. Modifie config/restaurant.json avec les infos fournies
3. Écrit le copywriting dans messages/fr.json et messages/en.json
4. Remplit lib/menu/fr.json et lib/menu/en.json
5. Adapte les variables CSS (rouge napolitain → OKLCH)
6. Liste les images à remplacer dans public/images/
7. Résume les modifications effectuées et ce qui reste à faire (images)
```
