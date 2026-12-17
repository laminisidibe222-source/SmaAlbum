# SmaAlbum

Le collector photo des mariages. Un marié crée un compte, décrit son mariage, règle **5 000 FCFA** via
SasPay, et reçoit un lien privé que ses invités ouvrent pour déposer leurs photos. Tout arrive dans un seul
album.

- **Live** — https://smaalbum.vercel.app
- **Données** — Neon Postgres (base `smaalbum`)
- **Paiement** — SasPay, 5 000 FCFA (XOF), une seule fois par mariage

## Ce qui est construit

| Parcours | Détail |
| --- | --- |
| Landing | Hero éditorial, ticker, section « Le collector » avec mock d'album, 3 étapes, tarif, FAQ, CTA |
| Compte | Inscription / connexion first-party (bcrypt + cookie JWT httpOnly), pages en deux colonnes |
| Nouveau mariage | Nom du collector, mariés, date, lieu, mot aux invités → puis paiement |
| Paywall | Le collector reste `pending` tant que SasPay n'a pas confirmé ; activation par webhook ou par vérification de la session au retour |
| Collector | Lien partageable, dépôt multiple par glisser-déposer, 400 photos max, suppression, lightbox |
| Album public | `/album/:slug` — galerie masonry privée par lien, téléchargement d'une photo |
| Démo (paiement) | Si `SASPAY_API_KEY` est absente, l'UI le dit clairement et propose une activation sans paiement |
| **Démo (visiteur)** | `/demo` ouvre un compte en **lecture seule** : un collector terminé (payé, 10 photos, album public) et un collector en attente, avec un panneau « parcours » sur le tableau de bord |

## Stack

- **Client** — React 19, Vite, Tailwind CSS v4, React Router
- **API** — Express 4 (Node), `pg`, `bcryptjs`, `jsonwebtoken`
- **Base** — Neon Postgres, schéma appliqué au démarrage (`server/db/schema.sql`)
- **Images** — compressées dans le navigateur (≤ 1800 px, JPEG 0.82) puis stockées en base64 dans Neon

## Structure

```
api/index.js            entrée serverless Vercel → server/src/app.js
server/src/app.js       toutes les routes /api
server/src/db.js        pool pg
server/src/env.js       configuration (dotenv optionnel)
server/src/pay.js       SasPay : checkout, webhook HMAC, lecture de session
server/db/schema.sql    users · collectors · photos · payments
client/src/pages        Landing, Login, Signup, Dashboard, NewCollector, Collector, PublicAlbum, PaymentReturn
client/src/components   Nav, Footer, AppShell, AuthLayout, Uploader, Logo, Icons, ui
client/public/images    hero.jpg, table.jpg, guests.jpg, auth.jpg
```

## Lancer en local

```bash
# 1. API (port 5000)
cd server && npm install && npm start

# 2. Web (port 5190, proxy /api → 5000)
cd client && npm install && npm run dev
```

`server/.env` :

```
DATABASE_URL=postgresql://.../smaalbum?sslmode=require
JWT_SECRET=...
BASE_URL=http://localhost:5000
CLIENT_URL=http://localhost:5190
SASPAY_API_KEY=
SASPAY_BASE_URL=https://api.saspay.me/api/v1
SASPAY_WEBHOOK_SECRET=
PRICE_FCFA=5000
MAX_PHOTOS=400
```

## API

| Méthode | Route | Rôle |
| --- | --- | --- |
| POST | `/api/auth/signup` · `/api/auth/login` · `/api/auth/logout` | compte (cookie `smaalbum_session`) |
| POST | `/api/auth/demo` | ouvre la session du compte de démonstration (`is_demo`, lecture seule) |
| GET | `/api/auth/me` | session courante (`user.name`, `user.isDemo`) |
| GET/POST | `/api/collectors` | liste / création (`pending`) |
| GET | `/api/collectors/:id` | collector + métadonnées photos |
| POST | `/api/collectors/:id/pay` | ouvre une session SasPay → `{ url }` |
| POST | `/api/collectors/:id/demo-pay` | activation démo (uniquement sans clé SasPay) |
| POST/GET | `/api/collectors/:id/photos` | dépôt / lecture (402 si non payé, 6 Mo max, 400 photos) |
| DELETE | `/api/collectors/:id/photos/:photoId` | suppression |
| POST | `/api/payments/reconcile` | vérifie la session SasPay au retour du paiement |
| POST | `/api/payments/webhook` | webhook signé (`x-saspay-signature` + `x-saspay-timestamp`) |
| GET | `/api/public/:slug` | album public (si payé) |
| GET | `/api/health` | état de la base + mode paiement |

## Notes

- Les secrets vivent uniquement côté serveur (variables Vercel). `DATABASE_URL` n'est jamais exposée au client.
- Les cookies sont `httpOnly`, `sameSite=lax`, `secure` en production.
- Sur Vercel, l'API tourne comme fonction serverless (`api/index.js`) ; le build du client est poussé dans `client/dist`.
- Les photos sont stockées dans Neon : au-delà de quelques milliers d'albums, prévoir un stockage objet.

## Compte de démonstration

Un visiteur y entre par `/demo` (ou le lien « Voir la démo » du site). Le serveur ouvre la session
du compte `demo@smaalbum.sn` (`users.is_demo = true`) : **lecture seule**, toutes les routes qui
écrivent répondent `403`.

Contenu posé par le script (idempotent) :

```bash
node --env-file=server/.env server/seed-demo.js
```

- `Mariage Awa & Lamine` — collector terminé : payé, 10 photos (`tools/demo-photos`), album public
  `/album/demo-awa-lamine`
- `Mariage Fatou & Moussa` — collector en attente (montre le début du parcours)

Migrations additives à appliquer sur la base : `server/db/reset.sql` et `server/db/demo.sql`.
