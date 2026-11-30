# SportSee

Tableau de bord sportif en React (projet 6 OpenClassrooms). L'utilisateur se connecte, puis consulte ses statistiques de course : distance par semaine, fréquence cardiaque, objectif de la semaine et profil.

## Stack

- React Router v8 (Create React Router, mode SPA)
- TypeScript
- Tailwind CSS (mobile first)
- Recharts pour les graphiques
- Context API pour l'authentification (token JWT en cookie)

## Lancer le projet

### 1. Le backend (fourni par OpenClassrooms)

Dépôt : https://github.com/OpenClassrooms-Student-Center/P6JS

Il demande Node 22 (il plante avec Node 25).

```bash
cd P6JS
nvm use 22
npm install
npm start
```

Le backend écoute sur http://localhost:8000.

### 2. Le front

```bash
npm install
npm run dev
```

L'application s'ouvre sur http://localhost:5173.

### Identifiants de test

Les comptes de test (sophiemartin, emmaleroy, marcdubois) et leurs mots de passe se trouvent dans le fichier de données du backend.

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run typecheck` | Vérification TypeScript |

## Organisation du code

```
app/
  routes/      pages : login, dashboard, profil, 404, layout protégé
  components/  éléments d'interface et graphiques Recharts
  services/    appels API (api.ts) et mise en forme des données (normalize.ts)
  hooks/       useUserData : charge et prépare les données de l'utilisateur
  context/     AuthContext : token, connexion, déconnexion
  utils/       calculs de semaines
  mocks/       données de démo
```

## Données de démo (mock)

Dans `app/services/api.ts`, passer `USE_MOCK` à `true` pour utiliser les données de `app/mocks/` sans backend. Aucun composant n'a besoin d'être modifié.
