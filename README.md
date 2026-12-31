# SB Événementiel 29

Site vitrine statique en français pour présenter les services de SB Événementiel 29 : animation, recherche de lieux, de traiteurs et d’artistes pour les événements d’entreprise, familiaux et associatifs.

## Aperçu local

Ouvrir `index.html` dans un navigateur, ou lancer un serveur local :

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Puis ouvrir `http://127.0.0.1:8000`.

## Configurer le formulaire

Le formulaire prépare un message dans la messagerie du visiteur. Aucun serveur et aucun service tiers ne sont utilisés.

Renseigner l’adresse e-mail professionnelle dans l’attribut `data-email` du formulaire dans `index.html` :

```html
<form class="contact-form reveal" id="contact-form" data-email="votre-adresse@exemple.fr">
```

Tant que cette adresse est vide, le formulaire affiche un message explicite et n’envoie aucune donnée.

## Fichiers

- `index.html` : contenu et structure sémantique de la page.
- `styles.css` : mise en page responsive, styles et animations.
- `script.js` : menu mobile, apparitions au défilement et préparation du message de contact.
- `assets/` : logo SB Événementiel fourni, favicon et illustration locale de la scène.
- `tests/test_site.py` : contrôles statiques sans dépendance externe.

## Vérifications

```bash
node --check script.js
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s tests -v
```
