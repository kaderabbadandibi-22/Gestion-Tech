# TECH-PLACE Gestion · application installable

Interface hébergée sur **GitHub Pages**, données dans **Google Sheets** via **Apps Script**.

```
index.html, sw.js, manifest.webmanifest, config.js, icons/   → site GitHub Pages (l'application)
apps-script/Code.gs, apps-script/Index.html                   → à coller dans Apps Script (le serveur)
```

## 1. Le serveur (Google Sheets)
1. Créez un Google Sheet vide › **Extensions › Apps Script**.
2. Collez `apps-script/Code.gs` dans `Code.gs`. Ajoutez un fichier HTML nommé `Index` et collez `apps-script/Index.html`.
3. **Paramètres du projet** › fuseau horaire **Africa/Niamey**.
4. **Déployer › Nouveau déploiement › Application Web** : *Exécuter en tant que* **Moi**, *Accès* **Tout le monde**. Autorisez, puis copiez l'URL qui finit par `/exec`.

> Après chaque modification de Code.gs : **Déployer › Gérer les déploiements › Modifier › Nouvelle version** (l'URL reste la même).

## 2. L'application (GitHub Pages)
1. Créez un dépôt GitHub et envoyez tout le contenu de ce dossier (sauf `apps-script/` si vous préférez le garder privé).
2. Optionnel : collez l'URL `/exec` dans `config.js` (`window.TP_API = '…'`). Sinon l'application la demande au premier lancement.
3. **Settings › Pages** › *Deploy from a branch* › `main` / `(root)` › Save. L'adresse ressemble à `https://votre-nom.github.io/techplace-gestion/`.

## 3. Installer
- **Android / Chrome / Edge** : ouvrez l'adresse › menu ⋮ › **Installer l'application** (ou l'icône d'installation dans la barre d'adresse).
- **iPhone (Safari)** : Partager › **Sur l'écran d'accueil**.

Le premier lancement affiche l'assistant de création de l'espace (ou la connexion si le classeur est déjà configuré).

## Mise à jour de l'interface
Remplacez `index.html` sur GitHub et changez le nom du cache dans `sw.js` (`tp-gestion-v15.1` → `v15.2`) pour que les appareils installés se mettent à jour.
