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
