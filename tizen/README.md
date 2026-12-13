# Naka Tizen

Base fonctionnelle pour une application Tizen 5.5 en reconstruction indépendante.

## Contenu

- Pairage avec code TV
- Liste et sélection des profils
- Lecture de l'écran Découvrir
- Recherche
- Navigation orientée télécommande
- Client HTTP configuré pour `https://naka.cx/api/v1`
- Stockage local du jeton et du profil courant

## Développement

Servir le dossier localement :

```bash
python3 tools/serve_tizen.py
```

Puis ouvrir `http://localhost:8080`.

## Test dans Tizen Studio

1. Importer le dossier `tizen` comme application Web Tizen.
2. Vérifier que l'API et les domaines externes sont autorisés.
3. Déployer sur l'émulateur TV 5.5.
4. Tester le pairage avec un code valide.
5. Tester les touches directionnelles, OK, Retour et les limites de focus.

## Lecteur

Le lecteur AVPlay n'est pas encore branché. Le fichier `js/api.js` expose déjà `streamingSource(id, params)` pour récupérer la source après validation côté service.

## Limites

- Aucun flux ni aucune donnée ne sont simulés.
- Le DRM et les pistes audio/sous-titres doivent être validés sur la source réelle.
- Les écrans Catalogue et Recherche restent à enrichir avec les données serveur.
- L'application ne contourne aucune protection d'accès.
