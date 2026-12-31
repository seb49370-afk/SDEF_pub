# SB Événementiel

Site vitrine statique et responsive pour SB Événementiel, réalisé en HTML, CSS et JavaScript sans dépendance ni étape de compilation.

## Lancer le site localement

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Ouvrir ensuite [http://127.0.0.1:8000](http://127.0.0.1:8000).

## Personnaliser

- Modifier les textes, les sections et les images dans `index.html`.
- Adapter les couleurs, les polices et la mise en page dans `styles.css`.
- Remplacer l’adresse de démonstration `contact@sb-evenementiel.fr` dans `index.html` et dans la constante `CONTACT_EMAIL` de `script.js` par l’adresse professionnelle validée.
- Le formulaire ouvre la messagerie du visiteur avec une demande préremplie ; aucun serveur ni service tiers n’est nécessaire.
- Les photographies sont chargées depuis Unsplash et les polices depuis Google Fonts. Une connexion internet est donc nécessaire pour afficher ces ressources.

## Publier avec GitHub Pages

Après fusion de la branche sur `main`, configurer **Settings → Pages → Build and deployment → Deploy from a branch**, puis sélectionner `main` et `/ (root)`.
