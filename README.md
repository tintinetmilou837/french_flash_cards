# Cartes Français – Flashcards de vocabulaire français

Application web installable (PWA) synchronisée directement avec votre Google Sheet : chaque onglet (sauf `Template`) devient un filtre dans l'application, dans l'ordre exact de gauche à droite.

## Structure attendue du Google Sheet
- **Onglet `Template`** : automatiquement ignoré.
- **Tous les autres onglets visibles** : deviennent des filtres dans le menu déroulant, du plus à gauche (tout en haut) au plus à droite (en bas).
- **Colonnes** :
  - **Colonne A** : Mot en français
  - **Colonne C** : Mot en anglais
  - **Colonne D** : Mot en mandarin
  - **Colonne E** : Nature du mot
  - **Colonne F** : Exemple en français

## Cartes & Modes
- **Recto** : mot en français uniquement.
- **Verso** : mot en français, audio en français (`🔊`), nature du mot, traduction en anglais (`EN`), traduction en mandarin (`中文`) et exemple en français (avec son bouton audio `🔊`).
- **Synchronisation automatique** : chaque nouvel onglet ajouté à gauche dans Google Sheets apparaît automatiquement en haut du menu déroulant à l'ouverture de l'app (ou via **Réglages → ↻ Recharger les onglets et nouveaux mots**), et reste disponible hors ligne.

## Formatage automatique des onglets datés
- Un onglet nommé `04122026` s'affiche automatiquement **`1 - 4 déc. 2026`** dans le menu déroulant, sur les cartes et dans les réglages.
- Lorsque vous ajoutez un nouvel onglet daté à gauche la semaine suivante (ex. `11122026`), il s'affiche automatiquement **`2 - 11 déc. 2026`** tout en haut du menu déroulant, sans jamais casser la progression des onglets précédents.

## Mise à jour affichage Réviser & Conjugaison (v10)
- **Banque de 500 phrases 100 % hors ligne** réparties en **3 niveaux de difficulté** : Débutant (170), Intermédiaire (170) et Avancé (160).
- **Suivi complet** : maîtrise par niveau, taux de réussite détaillé par temps grammatical, intégration dans l'onglet **Historique** et bouton **Revoir mes erreurs**.
- **Tests de 10 phrases** avec mélange automatique des temps (présent, passé composé, imparfait, futur proche, futur simple, conditionnel présent/passé, plus-que-parfait, futur antérieur, subjonctif présent/passé, impératif, passé simple, gérondif).
- **Règle de conjugaison systématique** affichée à chaque vérification, avec prononciation audio de la phrase complète.
