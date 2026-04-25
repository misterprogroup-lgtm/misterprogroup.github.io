# NgowaMix

Plateforme ivoirienne moderne de streaming et de telechargement de musique tradi-moderne, avec streaming gratuit et telechargement reserve aux membres Premium.

## Stack

- Next.js App Router
- React + Tailwind CSS
- PostgreSQL + Prisma
- Auth securisee par session JWT signee et cookie HttpOnly
- AWS S3 ready pour audio et covers
- CinetPay pour Orange Money, MTN Money, Moov Money et carte bancaire

## Fonctionnalites livrees

- Pages publiques : accueil, musiques, artistes, playlists, premium, a propos, contact, pages legales
- Espace utilisateur protege : profil, statut gratuit/Premium, historique d'ecoute, telechargements
- Dashboard admin protege : statistiques, gestion catalogue, route d'upload pre-signee
- Catalogue avec recherche, filtres, lecteur audio et verrou Premium sur le telechargement
- Streaming public via route dediee
- Paiement Premium via initialisation CinetPay + webhook + verification transaction
- Synchronisation automatique du statut Premium apres paiement accepte
- Version web complete : metadata SEO, Open Graph, sitemap, robots, manifest et icones pour installation mobile

## Architecture

- `app/`: pages, routes API, flux de paiement et middleware applicatif
- `components/`: UI reutilisable, espace utilisateur, espace admin
- `lib/auth/`: signature JWT, gestion cookie, verification session
- `lib/services/`: catalogues, abonnements, paiements, stockage, admin
- `lib/data/`: donnees de fallback et fixtures de seed
- `prisma/`: schema PostgreSQL, configuration Prisma et seed

## Installation

1. Installer les dependances
2. Copier `.env.example` vers `.env`
3. Renseigner `DATABASE_URL`, `AUTH_SECRET`, les identifiants CinetPay et les credentials S3
4. Generer Prisma :

```bash
npm run db:generate
```

5. Creer la base et appliquer la migration :

```bash
npm run db:migrate -- --name init
```

6. Injecter les donnees initiales :

```bash
npm run db:seed
```

7. Lancer le projet :

```bash
npm run dev
```

## Comptes de depart

- Admin : `admin@ngowamix.ci`
- Utilisateur Premium seed : `awa@ngowamix.ci`
- Mot de passe seed : `NgowaMix123`

## Regles metier actives

- L'ecoute en streaming est gratuite pour tous
- Le telechargement passe par verification de session + abonnement Premium actif
- Offre mensuelle : `8 000 FCFA`
- Offre annuelle : `60 000 FCFA`
- Le retour de paiement est valide par verification serveur chez CinetPay

## Routes importantes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/logout`
- `GET /api/catalog`
- `GET /api/catalog/[slug]`
- `GET /api/catalog/[slug]/stream`
- `GET /api/catalog/[slug]/download`
- `POST /api/premium/checkout`
- `POST /api/payments/cinetpay/notify`
- `GET /api/payments/cinetpay/return`
- `POST /api/admin/uploads/presign`

## Notes de production

- Les uploads media admin sont prevus via URLs S3 pre-signees
- Si S3 n'est pas configure, le streaming et le telechargement retombent sur un audio de preview
- Si CinetPay n'est pas configure, le checkout renvoie une reponse explicite de configuration manquante
- Si la base n'est pas configuree, les pages publiques peuvent encore s'appuyer sur les donnees de fallback

## Version web

- Le projet cible en priorite le navigateur avec une interface responsive et mobile-first
- Les icones, le manifest et les metadata de partage sont deja integres pour une mise en ligne web propre
- Pour la publication, renseigner `NEXT_PUBLIC_SITE_URL` avec l'URL finale du site
