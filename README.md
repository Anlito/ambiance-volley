# Ambiance Volley

Application pour tablette (format paysage) : l'arbitre note le score et lance l'ambiance sonore d'un match de volley.

- **Score** : toucher le grand chiffre = +1 (le service passe à cette équipe), « −1 » pour corriger. Sets de 25 points avec 2 points d'écart, 5e set en 15 points, match en 3 sets gagnants. Badges « Balle de set / Balle de match ».
- **Temps morts** : 2 par équipe et par set. Buzzer, 5 s d'attente, puis musique (rotation entre les 3 titres), compte à rebours de 30 s, fondu de la musique sur les 3 dernières secondes, buzzer de reprise. « Annuler » rend le temps mort à l'équipe.
- **Entre les sets** : double buzzer, 5 s d'attente, puis musique lancée automatiquement, minuteur de 3 min (buzzer à la fin), « Annuler le dernier point » si le point de fin de set était une erreur.
- **Effets** : Ace, Super attaque, Monster block, Sauvetage, Too hot to handle, Discussion / challenge, Sifflet, Applaudissements (le bouton clignote sur balle de set ou de match). Retoucher un effet en cours l'arrête ; la musique baisse pendant un effet.
- **Feuille de match** : bouton « 📋 Match » : points de chaque set et sets gagnés par équipe, bouton « Copier le résultat ». Chaque match terminé est gardé dans l'historique de la tablette (date, durée, détail des sets) ; un match abandonné par « Nouveau match » y est noté « interrompu ».
- **Côtés** : bouton « ⇄ Côtés » en haut pour échanger les équipes à l'écran (changement automatique à chaque set et à 8 points du 5e set, réglable).
- Le match est sauvegardé sur la tablette (pas de perte si la page se recharge).
- **Écran toujours allumé** : la tablette ne se met pas en veille tant que l'appli est ouverte (verrou demandé à l'ouverture, redemandé automatiquement s'il est relâché ; état visible dans Réglages).

## Installer sur la tablette

1. Avec Internet, ouvrir https://anlito.github.io/ambiance-volley/ dans Chrome (Android) ou Safari (iPad).
2. Installer l'appli :
   - Android : bouton vert **📲 Installer** en haut de l'écran (ou menu ⋮ → « Installer l'application » / « Ajouter à l'écran d'accueil ») ;
   - iPad : bouton Partager → « Sur l'écran d'accueil ».
3. Ouvrir l'appli depuis son icône : un bandeau jaune indique les sons manquants. Toucher **📂 Importer les sons** et choisir les 15 fichiers MP3 d'un coup (sur Android, les prendre dans « Téléchargements » ou « Fichiers » plutôt que dans « Audio », pour garder leurs noms). L'écran « Ranger les sons » montre où va chaque fichier : corriger avec la liste déroulante ceux marqués ❓, puis « Enregistrer dans la tablette ».
4. Vérifier dans Réglages, rubrique « Installation et hors ligne » : les trois lignes doivent être cochées ✓.

Ensuite l'appli et les sons fonctionnent **sans Internet** (gymnase sans réseau). Le match en cours est gardé même si l'appli est fermée. Quand l'appli est mise à jour, la nouvelle version arrive toute seule à la prochaine ouverture avec Internet (les sons importés sont conservés).

## Mode hors ligne en un bouton

Bouton **⬇️ Préparer le mode hors ligne** (bandeau jaune ou Réglages) : l'appli télécharge elle-même tous les sons du dossier `sons/` du site et les garde dans la tablette. Les sons déjà présents (importés ou choisis à la main) sont conservés.
Pour que ce bouton trouve les sons, les fichiers MP3 doivent être dans le dossier `sons/` du dépôt, avec les noms attendus (`ace.mp3`, `tm-song-2.mp3`, `set-jump.mp3`…).

## Sons

Le sifflet (`sons/sifflet.wav`) est un son de synthèse créé pour l'appli : il est dans le dépôt et toujours disponible.

Les fichiers sont dans `sons/` (noms attendus dans `SLOTS`, en haut du script de `index.html`).
Sans ce dossier (par exemple si l'appli est en ligne sans les MP3), **Réglages → Importer des sons** : on choisit tous les fichiers d'un coup, ils sont reconnus d'après leur nom et gardés dans la tablette.

## Tester sur l'ordinateur

Servir le dossier avec un petit serveur local (le son ne passe pas en ouvrant `index.html` directement depuis le disque sur certains navigateurs).
