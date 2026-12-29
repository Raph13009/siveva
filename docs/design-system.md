# Siveva — Design System

Identité couleur verrouillée : **Orange pastel**.  
Thème clair, chaleureux, lisible. L’anthracite sert au texte et aux contrastes, jamais comme fond de page.

Source de vérité CSS : `src/styles/studio.css` (tokens `.studio`) et `src/styles/brand-theme.css` (application).

---

## 1. Palette

### Couleurs fondatrices

| Rôle | Nom | Hex | Usage |
|---|---|---|---|
| Marque | Orange pastel | `#F2B38D` | Boutons primaires, pastilles, favicon, accents de surface |
| Fond | Blanc chaud | `#FFF8F2` | Fond de page, héros, sections principales |
| Texte | Anthracite | `#352E33` | Titres, corps, logo sur orange |

### Surfaces

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#FFF8F2` | Fond global |
| `--paper` | `#FFFDFB` | Cartes, panneaux, sections papier |
| `--paper-2` | `#FBEADF` | Sections lavées, footer, bandeaux |
| `--ink-2` | `#40373D` | Surfaces anthracite secondaires (rares) |
| `--ink-3` | `#4C4248` | Surfaces anthracite tertiaires (rares) |

### Texte

| Token | Hex | Usage |
|---|---|---|
| `--ink` / `--text` | `#352E33` | Texte principal |
| `--soft` | `#53484C` | Chapôs, textes secondaires |
| `--muted` | `#6A5C58` | Labels, légendes, métadonnées |
| `--muted-2` | `#6A5C58` | Labels sur papier |

### Accents

| Token | Hex | Usage |
|---|---|---|
| `--pink` | `#F2B38D` | Orange pastel de marque |
| `--rose` | `#F6C7A8` | Hover des boutons pastel |
| `--of-accent` | `#B45A38` | Texte d’accent, tags, liens forts (contraste AA sur crème) |
| `--of-accent-light` | `#C96A40` | Logo, mots en italique, traits de diagramme |
| `--logo` | `#C96A40` | Wordmark en haut à gauche |
| `--live` | `#22C55E` | Indicateur « en ligne » uniquement |
| `--of-alert` | `#C45C3A` | Erreurs de formulaire |

### Traits

| Token | Valeur |
|---|---|
| `--line` | `rgba(53, 46, 51, 0.12)` |
| `--line-dark` | `rgba(53, 46, 51, 0.14)` |

### Contraste

L’orange pastel `#F2B38D` ne porte jamais de texte blanc.  
Texte sur orange pastel : anthracite `#352E33`.  
Texte orange sur crème : uniquement `#B45A38` ou `#C96A40`.

---

## 2. Logo

Le wordmark `siveva` suit `currentColor`.

| Contexte | Couleur du logo | Pourquoi |
|---|---|---|
| Fond crème / blanc chaud | `#C96A40` | Orange lisible, identité visible |
| Fond orange pastel | `#352E33` | L’orange sur orange disparaît |
| Photo ou fond sombre | `#C96A40` + halo crème | Reste visible sans mélange `difference` |

Le header n’utilise plus `mix-blend-mode: difference`.  
Un halo crème (`drop-shadow`) garde le logo lisible pendant le scroll, y compris au-dessus d’un aplat orange, avant le bascule anthracite.

Fichiers :

- Wordmark inline : `src/components/brand/SivevaWordmark.tsx`
- Favicon : `public/favicon.svg` — carré `#F2B38D`, monogramme anthracite
- Apple / Android : mêmes couleurs

---

## 3. Composants

### Boutons

- Primaire : fond `#F2B38D`, texte `#352E33`, hover `#F6C7A8`
- Ghost : bordure anthracite, fond transparent, hover anthracite / crème
- Pill header : fond `#F2B38D`, texte anthracite

### Header

- Transparent, sans bandeau : logo, petits liens, langue et bouton
- Liens en `mix-blend-mode: difference`, comme en production
- Logo orange hors du mélange, anthracite sur fond orange (voir §2)
- Mega menu au survol : fond `#FFFDFB`, texte anthracite

### Footer

- Fond `#FBEADF`
- Texte anthracite, liens `#53484C`

### Formulaires

- Panneau `#FFFDFB`
- Champs blancs, bordure `rgba(53, 46, 51, 0.16)`
- Focus : bordure `#C96A40`

### Héros

Fond clair, sans bords sombres :

```css
radial-gradient(70% 80% at 88% 12%, rgba(242, 179, 141, 0.42), transparent 58%),
radial-gradient(55% 50% at 8% 92%, rgba(242, 179, 141, 0.22), transparent 62%),
#FFF8F2
```

---

## 4. Typographie

Inchangée.

- Display : Cabinet Grotesk
- Corps : General Sans
- Accent italique : Instrument Serif
- Labels : monospace système

Les mots en `.serif` passent en `#C96A40`.

---

## 5. Tokens CSS

```css
.studio {
  --bg: #fff8f2;
  --ink: #352e33;
  --ink-2: #40373d;
  --ink-3: #4c4248;
  --paper: #fffdfb;
  --paper-2: #fbeadf;
  --text: #352e33;
  --muted: #6a5c58;
  --muted-2: #6a5c58;
  --soft: #53484c;
  --line: rgba(53, 46, 51, 0.12);
  --line-dark: rgba(53, 46, 51, 0.14);
  --pink: #f2b38d;
  --rose: #f6c7a8;
  --logo: #c96a40;
  --of-accent: #b45a38;
  --of-accent-light: #c96a40;
}
```

`theme-color` navigateur : `#FFF8F2`.

---

## 6. Interdits

- Fond de page navy `#0B1028`
- Accent indigo `#4B49D1`
- Favicon bleu `#274DE9`
- Texte blanc sur orange pastel
- Header en `mix-blend-mode: difference`
