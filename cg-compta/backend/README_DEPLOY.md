# Déploiement simple pour débutant (Supabase + Render + Vercel)

1. Crée un compte Supabase, crée un projet, récupère DATABASE_URL.
2. Dans Supabase SQL Editor, exécute `db/schema.sql` pour créer les tables.
3. Crée un repo GitHub et pousse ce dossier `backend` et `frontend`.
4. Deploy backend on Render: connect GitHub repo, point to /backend, set env vars from .env.example.
5. Deploy frontend on Vercel: connect GitHub repo, point to /frontend, build = `npm run build`.
6. Fill Stripe keys and SMTP in Render environment dashboard.
