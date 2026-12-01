# Cartes Français – Flashcards de vocabulaire français

Application web installable (PWA) pour réviser son vocabulaire français depuis un Google Sheet (chaque onglet = un deck) et/ou des fichiers `.csv` sur GitHub, avec traduction en anglais et en chinois, phrases d'exemple hors ligne et prononciation audio en français.

## Contenu du dépôt
- `index.html`, `app.js`, `style.css` : l'application
- `sw.js`, `manifest.webmanifest`, `icons/` : installation sur écran d'accueil et fonctionnement hors ligne
- `decks/` : fichiers `.csv` optionnels et fichier permanent `decks/examples.json`
- `google-apps-script/Code.gs` : script Google Apps Script à coller dans votre Google Sheet

## Mise à jour de l'application
1. Remplacez les fichiers modifiés à la racine du dépôt GitHub (*Add file → Upload files → Commit changes*), sans écraser votre dossier `decks/`.
2. Patientez ~1 minute, puis ouvrez l'app sur iPhone → **Réglages → Forcer la mise à jour de l'application** jusqu'à voir la nouvelle version en bas de la page.

## Phrases d'exemple hors ligne (100 % permanent)
- **Stockage permanent illimité** : les exemples téléchargés ou édités sont enregistrés durablement sur votre appareil (IndexedDB + localStorage), sans plafond et sans jamais mettre en cache les erreurs hors ligne.
- **Téléchargement en une fois (gratuit, via Tatoeba)** : dans **Réglages → Phrases d'exemple hors ligne**, appuyez sur **⬇ Télécharger les exemples hors ligne** pour récupérer en une passe des phrases naturelles en français (avec traduction anglaise quand disponible) pour tous vos mots manquants, avec compteur en direct et bouton **⏹ Arrêter**.
- **Synchronisation permanente via GitHub (`decks/examples.json`)** : une fois le téléchargement terminé, appuyez sur **Exporter examples.json (pour GitHub)** puis déposez ce fichier dans `decks/examples.json` sur GitHub (ou importez-le directement sur un autre appareil). L'application le charge automatiquement et `sw.js` le conserve hors ligne en permanence — plus aucun appel réseau n'est nécessaire.
- **Édition manuelle (`✎`)** : au verso de chaque carte, appuyez sur `✎` (ou `✎ exemple` si la carte n'en a pas encore) pour ajouter ou corriger une phrase d'exemple et sa traduction anglaise.
- **Priorité d'affichage** : Édition manuelle → Colonne exemple du Google Sheet → `decks/examples.json` → Cache téléchargé sur l'appareil.
- **Option avancée (IA Gemini)** : repliée dans Réglages, entièrement optionnelle, pour servir uniquement de secours sur les expressions introuvables sur Tatoeba.

## Modes et fonctionnement
- **Recto** : mot en français uniquement. **Verso** (ajusté à l'écran sans défilement) : mot en français, audio `fr-FR`, traductions EN et 中文, phrase d'exemple (avec son audio `🔊` et édition `✎`), tags.
- **Modes** : Standard (répétition espacée F→A), Réussite, Quiz, Audio, Mémo (4×4) et Tableau.
- **Decks instantanés** : vos cartes restent affichées dès l'ouverture depuis le cache local ; la synchronisation Google Drive se fait silencieusement en arrière-plan.
