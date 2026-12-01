# Cartes Français – Flashcards de vocabulaire français

Application web installable (PWA) pour réviser son vocabulaire français depuis un Google Sheet (chaque onglet = un deck) et/ou des fichiers `.csv` sur GitHub, avec traduction en anglais et en chinois, exemples d'utilisation et prononciation audio en français.

## Contenu du dépôt
- `index.html`, `app.js`, `style.css` : l'application
- `sw.js`, `manifest.webmanifest`, `icons/` : installation sur écran d'accueil et mode hors ligne
- `decks/` : fichiers `.csv` optionnels (un fichier = un deck ; tu peux supprimer `exemple.csv` une fois ton Google Sheet connecté)
- `google-apps-script/Code.gs` : script à coller dans ton Google Sheet (ne pas y mettre ton vrai code secret sur un dépôt public)

## Mise en ligne sur GitHub Pages
1. Crée un nouveau dépôt **public** sur GitHub (ex. `french-flashcards`).
2. Dézippe l'archive puis *Add file → Upload files* et glisse tout le contenu (dossiers `icons` et `decks` inclus). Clique sur **Commit changes**.
3. Va dans *Settings → Pages* : Source = **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Attends ~1 minute : ton app est en ligne à `https://TON-PSEUDO.github.io/french-flashcards/`.
5. Sur iPhone/iPad : ouvre l'URL dans **Safari** → Partager → **Sur l'écran d'accueil**.

## Connecter ton Google Sheet
1. Ouvre ton Google Sheet → **Extensions → Apps Script**.
2. Colle le contenu de `google-apps-script/Code.gs` et remplace `MONCODESECRET` par ton propre code secret.
3. Clique sur **Déployer → Nouveau déploiement → Application Web** :
   - *Exécuter en tant que* : **Moi**
   - *Qui a accès* : **Tout le monde**
4. Copie l'URL `/exec` obtenue et ajoute `?key=TON_CODE_SECRET` à la fin.
5. Dans l'app → **Réglages → Source des decks**, colle cette URL puis clique sur **Enregistrer la source et recharger**.

### Structure du Google Sheet
- **Chaque onglet visible = un deck** portant le nom de l'onglet. Les onglets masqués sont ignorés.
- **Colonnes reconnues automatiquement** (1re ligne = en-têtes) :
  - Français : `french`, `français`, `fr`, `mot`, `法文`, `法語`…
  - Chinois : `chinese`, `chinois`, `zh`, `中文`, `繁體中文`…
  - Anglais : `english`, `anglais`, `en`, `英文`, `英語`…
  - Exemple (facultatif) : `example`, `exemple`, `phrase`, `cas d'utilisation`, `例句`…
  - Tags (facultatif, si tu en ajoutes plus tard) : `tags`, `tag`, `catégorie`, `leçon`…

## Exemples d'utilisation
- Si une carte possède déjà un exemple dans ton Google Sheet, l'application l'affiche tel quel.
- Si la colonne est vide, l'application génère automatiquement une phrase hors ligne (`exemple auto`).
- **Pour des phrases inventées encore plus naturelles** (2 options au choix) :
  1. **Dans l'app** : renseigne une clé API Gemini dans *Réglages → Phrases d'exemple IA* (stockée uniquement sur ton appareil ; les phrases générées sont mises en cache pour fonctionner hors ligne).
  2. **Dans le Google Sheet** : utilise la fonction `remplirExemplesManquants()` incluse dans `Code.gs` pour remplir directement les cases vides de ton Sheet.

## Fonctionnalités
- **Recto** : mot en français uniquement.
- **Verso** : mot en français, prononciation audio française (`fr-FR`, lecture auto réglable + vitesse réglable), traduction en anglais, traduction en chinois, exemple d'utilisation (avec son propre bouton audio), tags personnalisables.
- **Modes** : Standard (répétition espacée F→A), Réussite, Quiz (mot → traduction), Audio (écoute → mot), Mémo (grille 4×4), et mode Tableau.
- **Historique** : statistiques, série en cours, graphique 7/30 jours, calendrier mensuel (objectif 100 cartes/jour), qualité des réponses.
- **Sauvegarde** : export / import JSON dans Réglages.
