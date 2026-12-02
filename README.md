# Initiation React Router

Application React avec un menu (`MonMenu`) et trois pages : **Accueil**, **Apropos** et **Contact**, reliées par React Router v6.

## Lancer le projet

```bash
npm install
npm start
```

Puis ouvrir http://localhost:3000

## Structure

```
src/
├── index.js              # BrowserRouter englobe <App />
├── App.js                # Définition des routes (Routes / Route)
├── App.css
├── index.css
├── components/
│   └── MonMenu.js        # Menu (Link) + <Outlet /> pour les pages
└── pages/
    ├── Accueil.js        # route index  "/"
    ├── Apropos.js        # route        "/apropos"
    └── Contact.js        # route        "/contact"
```

## Notions utilisées

- **BrowserRouter** : routeur qui utilise l'API d'historique HTML5 (pushState, replaceState, popstate) pour synchroniser l'interface avec l'URL.
- **Routes / Route** : associent un chemin (`path`) à un composant (`element`). `index` désigne la route par défaut de la route parente.
- **Link** : lien qui change de page sans recharger le navigateur.
- **Outlet** : utilisé dans la route parente (`MonMenu`) pour afficher la route enfant active.
