# INVITYOU

Plateforme de création et d'envoi d'invitations numériques (mariage, anniversaire,
date, rendez-vous...) avec thèmes visuels et ouvertures animées (enveloppe,
parchemin, confettis, rideau de nuit).

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Vercel Postgres** (base de données)
- **lucide-react** (icônes)

Aucun compte utilisateur : chaque visiteur reçoit un identifiant anonyme (cookie)
qui lui permet de retrouver ses invitations dans l'onglet "Mes invitations".

## 1. Installer en local

```bash
npm install
```

Copie `.env.example` en `.env.local` et renseigne `POSTGRES_URL` (voir étape 3).

```bash
npm run dev
```

L'app tourne sur http://localhost:3000

## 2. Mettre le code sur GitHub

```bash
git init
git add .
git commit -m "Premier commit INVITYOU"
git branch -M main
git remote add origin https://github.com/TON-PSEUDO/invityou.git
git push -u origin main
```

(Crée d'abord le dépôt vide sur github.com → "New repository", sans README.)

## 3. Déployer sur Vercel

1. Va sur [vercel.com/new](https://vercel.com/new)
2. "Import Git Repository" → sélectionne `invityou`
3. Vercel détecte Next.js automatiquement → clique **Deploy**

## 4. Ajouter la base de données Postgres

1. Dans ton projet Vercel → onglet **Storage** → **Create Database** → **Postgres** (Neon)
2. Une fois créée, connecte-la à ton projet (bouton "Connect Project") : la variable
   `POSTGRES_URL` est alors injectée automatiquement dans ton déploiement.
3. Toujours dans Storage → ta base → onglet **Query**, colle le contenu de
   `sql/schema.sql` et exécute-le une fois. Cela crée les tables `invites` et `rsvps`.
4. Redéploie le projet (Vercel → Deployments → "Redeploy") pour que la nouvelle
   variable d'environnement soit prise en compte.

Ton site est en ligne, par exemple sur `https://invityou.vercel.app`.
Chaque invitation créée génère un vrai lien du type
`https://invityou.vercel.app/i/A1B2-C3D4`, ouvrable par n'importe qui.

## 5. Domaine personnalisé (optionnel)

Projet Vercel → **Settings → Domains** → ajoute `invityou.com` (ou autre) et suis
les instructions DNS.

## Roadmap / prochaines étapes possibles

- Envoi automatique par email/SMS (Resend, Twilio) au moment du scellage
- Comptes utilisateurs (email/mot de passe ou magic link) au lieu du cookie anonyme
- Plan de table / gestion avancée des invités
- Multi-langue (FR/EN)
- Musique d'ambiance à l'ouverture de la carte
- Upload de photo de couverture personnalisée

## Structure du projet

```
app/
  page.js              → accueil (atelier / mes invitations / code)
  layout.js
  globals.css
  i/[id]/page.js        → page publique de l'invitation (SSR)
  i/[id]/GuestClient.js  → ouverture animée + RSVP (client)
  api/invites/route.js               → GET liste / POST créer
  api/invites/[id]/route.js          → GET détail / DELETE
  api/invites/[id]/rsvp/route.js     → GET réponses / POST répondre
components/           → Wizard, InvitationCard, OpeningReveal, MyInvites...
lib/theme.js          → thèmes, types d'événements, helpers
lib/db.js             → connexion Postgres + mapping des lignes
sql/schema.sql        → schéma de base de données
middleware.js         → cookie visiteur anonyme
```
