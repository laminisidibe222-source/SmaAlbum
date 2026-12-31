# SmaAlbum — handoff

## État (dernier passage)

Refonte visuelle « Travello » (pin Pinterest de référence, `.pin-ref.jpg`) terminée
sur toutes les surfaces publiques.

Fait :

- `client/src/landing.css` — nouveau système de styles `.lp-*` (coque crème sur fond
  bleu pâle, accent orange + jaune, titres Plus Jakarta Sans, surlignage jaune `.hl`).
- `client/src/pages/LandingPage.jsx` — réécrite : Header / Hero / Marquee / Overview /
  Gallery / CollectorSection / Steps / Guarantees / Pricing / Faq / FinalCta.
- `client/src/components/Footer.jsx` — carte sombre `#2d3134` avec halos jaune + orange,
  partagée par la landing et l'album public.
- `client/src/components/Logo.jsx` — nouveau ton `cream` (texte crème + anneau jaune)
  pour les fonds sombres. Tons `ink` et `ivory` inchangés.
- `client/src/pages/PublicAlbumPage.jsx` — passée dans la même coque `lp-stage` / `lp-sheet`.
- `client/src/components/AuthLayout.jsx` — coque Travello + panneau photo arrondi
  (`/connexion`, `/inscription`, `/mot-de-passe-oublie`, `/reinitialiser`).
- `client/src/components/Nav.jsx` — supprimé (plus importé par aucune page).
- `client/index.html` — Plus Jakarta Sans ajoutée au lien Google Fonts.

Vérifié : `npx vite build` OK ; captures headless 1440 px + 500 px sur `/`, `/connexion`,
`/inscription`, `/album/demo` (l'API n'étant pas lancée en local, `/album/*` et `/demo`
affichent l'état d'erreur — la coque est bonne).

## Reste à faire

- `DashboardPage.jsx`, `CollectorPage.jsx`, `NewCollectorPage.jsx`, `DemoPage.jsx`,
  `PaymentReturnPage.jsx` utilisent encore l'ancienne palette (`bg-ivory`, `text-gold`,
  `.card`, `.btn-ink`…). Décider : restyle complet, ou mise à jour des tokens
  `@theme` de `client/src/index.css` (plus rapide, mais change tout d'un coup).
- Les composants partagés `.field`, `.btn-ink`, `.btn-ghost`, `.link`, `.eyebrow`,
  `.card` sont encore dans l'ancien style ; les overrides Travello sont limités à
  `.lp-auth-main` dans `landing.css`.

## Design system

| Rôle | Valeur |
| --- | --- |
| fond (stage) | `#e1ebea` |
| feuille | `#faf8ed` |
| encre | `#2d3134` |
| gris | `#767f85` / `#9aa4a9` |
| filet | `#e9e5d8` |
| orange | `#f66f4d` (hover `#e85c39`) |
| jaune | `#ffd279` |
| bleu | `#3d42df` |
| titres | Plus Jakarta Sans 800, `letter-spacing:-0.03em` |
| texte | Inter |
| logo | Fraunces (déjà en place) |

## Commandes

```bash
cd client && npm run dev      # dev (port 5190 utilisé pendant la session)
cd client && npx vite build   # build
```

Captures de contrôle : Chrome headless
`--headless=new --window-size=1440,7200 --virtual-time-budget=9000 --screenshot=...`
(les images `loading="lazy"` demandent ~15 s avant d'être toutes décodées).

---

## Session 2 — espace connecté (commit `547f3e3`)

Même langage Travello (police, palette, carte flottante) appliqué derrière le paiement :

| Fichier | Ce qui a changé |
| --- | --- |
| `components/AppShell.jsx` | bandeau démo, en-tête flottant : logo + **pilule de navigation à deux lignes** (libellé / accroche, où l'on est) + CTA orange \(+\) utilisateur + Quitter, tiroir `max-[900px]` |
| `components/ui.jsx` | `Card`, `Btn`, `Field`, `Notice`, `Pill`, `Stat` réécrits : livre `#faf8ed`, contour filet, ombre douce, `display` sans-serif |
| `pages/DashboardPage.jsx` | « Bonjour Awa. », 3 stats, cartes collector en grille Travello, carte « Créer le vôtre » en pointillés |
| `components/DemoTour.jsx` | panneau encre, 4 étapes numérotées + le fait, liens par étape |
| `pages/CollectorPage.jsx` | fil d'Ariane, bandeau lien/jauge, dépôt à gauche, mosaïque à droite |
| `pages/NewCollectorPage.jsx` | carte 3 étapes + état démo, modale de confirmation redessinée |
| `components/Photo.jsx` | placeholder dégradé + icône au lieu d'un bloc sombre |

Détails à retenir :

- `.display` ne fixe plus `color` (sinon les titres disparaissaient sur le panneau encre).
- Le CTA du hero du tableau de bord est masqué à partir de 900 px : l'en-tête a déjà « Créer le mien ».
- Sur mobile, la pilule de navigation est remplacée par le tiroir (`.app-burger`).
- `client/src/lib/api.js` : la ligne `include: 'same-origin'` est un reste inoffensif (l'option valable est `credentials`).

Vérifié au navigateur (1440 et 390 px) : `/`, `/connexion`, `/tableau-de-bord`, `/collecteur/:id` (payé et en attente), `/nouveau` en démo, tiroir mobile.

### Reprise rapide (état au 31/12)

- `git log` : dernier commit `7723a90` — « plein cadre » : la page remplit tout l'écran.
- `client/src/landing.css` : `.lp-stage { padding: 0 }`, `.lp-sheet { width:100%; max-width:none; margin:0; border-radius:0; box-shadow:none }`, `.lp-auth { min-height:100dvh }`, `.lp-auth-photo { margin:0; border-radius:0 }`.
- Landing, `/connexion`, `/inscription`, album public et espace connecté partagent ces trois classes : une modif ici s'applique à tout.
- Serveur Vite de dev : `cd client && npm run dev` (5173 en pratique), API `node server/index.js` (5000).
- Captures : `.shot.mjs <url> <fichier.png> [largeur] [hauteur]` (délai 11 s), à supprimer avant remise.
