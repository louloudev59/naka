# Contribuer à Naka

Ce guide explique comment proposer des modifications au projet, même si vous n'avez aucun accès direct au dépôt.

## 1. Prérequis

Avant de commencer, vous devez disposer de :

- Un compte [GitHub](https://github.com/).
- Git installé sur votre ordinateur.
- Un éditeur de code (j'utilise Visual Studio Code)

Vérifiez que Git est installé :

```bash
git --version
```

Configurez votre identité Git si ce n'est pas déjà fait :

```bash
git config --global user.name "Votre nom"
git config --global user.email "votre@email.com"
```

## 2. Forker le projet

Vous ne pouvez pas modifier directement le dépôt original. Vous devez d'abord créer votre propre copie du projet.

1. Allez sur [github.com/louloudev59/naka](https://github.com/louloudev59/naka).
2. Cliquez sur **Fork** en haut à droite
3. Sélectionnez votre compte GitHub.
4. Cliquez sur **Create fork**.

Vous disposez maintenant de votre propre copie du projet.

## 3. Cloner votre Fork

Ouvrez un terminal et récupérez votre copie :

```bash
git clone https://github.com/VOTRE-PSEUDO/naka.git
cd naka
```

Ajoutez le dépôt original comme référence distante :

```bash
git remote add upstream https://github.com/louloudev59/naka.git
```

Vous pouvez vérifier vos dépôts distants :

```bash
git remote -v
```

- `origin` : votre Fork personnel.
- `upstream` : le dépôt original de Naka.

## 4. Créer une branche

Avant chaque contribution, créez une nouvelle branche.

Commencez par récupérer les dernières modifications du projet original :

```bash
git fetch upstream
git switch main
git merge upstream/main
```

Puis créez votre branche :

```bash
git switch -c feature/nom-de-la-fonctionnalite
```

Utilisez un nom explicite :

| Préfixe | Utilisation |
|---|---|
| `feature/` | Nouvelle fonctionnalité |
| `fix/` | Correction de bug |
| `ui/` | Amélioration visuelle |
| `refactor/` | Amélioration du code |
| `docs/` | Documentation |

Exemples :

```bash
git switch -c feature/search
git switch -c fix/login-error
git switch -c ui/navbar
```

Une branche doit correspondre à une seule contribution.

## 5. Effectuer ses modifications

Vous pouvez maintenant travailler sur le projet.


Quelques règles à respecter :

- Respecter la structure et les conventions existantes.
- Éviter les modifications sans rapport avec votre contribution.
- Ne pas supprimer du code sans comprendre son utilité.
- Privilégier la réutilisation du code existant.
- Tester les modifications avant de les proposer.
- Ne jamais ajouter de mots de passe, clés API ou données personnelles.

## 6. Enregistrer ses modifications

Vérifiez les fichiers modifiés :

```bash
git status
```

Examinez les changements :

```bash
git diff
```

Ajoutez vos modifications :

```bash
git add .
```

Créez un commit :

```bash
git commit -m "feat: add search functionality"
```

Utilisez les préfixes suivants pour vos commits :

| Préfixe | Signification |
|---|---|
| `feat:` | Nouvelle fonctionnalité |
| `fix:` | Correction d'un bug |
| `style:` | Modification visuelle |
| `refactor:` | Réorganisation du code |
| `docs:` | Documentation |
| `perf:` | Amélioration des performances |

Privilégiez des commits courts et compréhensibles.

## 7. Envoyer sa contribution sur GitHub

Envoyez votre branche sur votre propre Fork :

```bash
git push -u origin feature/nom-de-la-fonctionnalite
```

Vos modifications sont maintenant disponibles sur GitHub.

## 8. Créer une Pull Request

C'est la dernière étape : proposer vos modifications au projet original.

1. Rendez-vous sur votre Fork GitHub.
2. Cliquez sur **Contribute**, puis **Open pull request** (ou **Compare & pull request**).
3. Vérifiez que les dépôts et branches sont correctement sélectionnés.

Configuration attendue :

- **Base repository :** `louloudev59/naka`
- **Base branch :** `main`
- **Head repository :** votre Fork personnel.
- **Compare branch :** votre branche de contribution.

Rédigez ensuite une description contenant :

- Le but de votre contribution.
- Les modifications effectuées.
- Les éventuels problèmes corrigés.
- Des captures d'écran si nécessaire.

Cliquez sur **Create pull request**.

Votre proposition sera alors visible 

## 9. Après l'envoi de la Pull Request

Votre contribution sera examinée avant toute intégration.

Plusieurs situations sont possibles :

- **Acceptée :** vos modifications seront fusionnées dans le projet.
- **Modifications demandées :** vous devrez apporter les corrections nécessaires.
- **Refusée :** votre contribution ne sera pas intégrée.

Si des corrections sont demandées, effectuez-les sur la même branche :

```bash
git add .
git commit -m "fix: address review feedback"
git push
```

La Pull Request sera automatiquement mise à jour.

## 10. Synchroniser son Fork

Pour éviter de travailler sur une version obsolète du projet, récupérez régulièrement les dernières modifications :

```bash
git fetch upstream
git switch main
git merge upstream/main
git push origin main
```

Pour commencer une nouvelle contribution, créez toujours une nouvelle branche depuis cette version à jour.

---

## Commandes essentielles

| Commande | Utilité |
|---|---|
| `git clone URL` | Cloner son Fork |
| `git remote -v` | Voir les dépôts distants |
| `git fetch upstream` | Récupérer les nouveautés du projet original |
| `git status` | Voir les modifications |
| `git switch main` | Revenir sur main |
| `git switch -c nom` | Créer une branche |
| `git add .` | Ajouter les modifications |
| `git commit -m "message"` | Créer un commit |
| `git push` | Envoyer les modifications |
| `git pull` | Récupérer les modifications |
| `git merge nom` | Fusionner une branche |

## Merci de contribuer à Naka !

Chaque contribution, quelle que soit son importance, aide à améliorer le projet !!!!

**Bon développement !**