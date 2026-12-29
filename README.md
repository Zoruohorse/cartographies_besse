# Cartographie des acteurs — Data center de Bessé-sur-Braye

Cartographie documentaire interactive de la reconversion de l’ancienne papeterie Arjowiggins par Éclairion à Bessé-sur-Braye et Bonneveau. Base arrêtée au 29 décembre 2026.

## Publication

Déposer tous les fichiers à la racine du dépôt GitHub. Le site est statique, sans dépendance de construction ni service payant. Dans **Settings → Pages**, sélectionner **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**. L'absence de fichier Jekyll est gérée par `.nojekyll`.

Le site doit alors être disponible à l'adresse `https://zoruohorse.github.io/cartographies_besse/` si le dépôt porte ce nom et si Pages est activé.

## Fonctionnalités

Modèle de référence : `Zoruohorse/cartographies_Fos`, qui inclut la vue en cartes et la vue réseau (moteur et styles repris du projet existant). Les cinq onglets sont conservés :

- **Cartographie des acteurs** — recherche, filtres catégories et positions, fiches, certification documentaire, accès aux preuves et liens entre acteurs.
- **Synthèse des oppositions** — griefs documentés, arguments et points de divergence, sans généralisation à la population.
- **Points de vigilance et sources** — enjeux ouverts, références cliquables et qualification des limites.
- **Chronologie** — jalons documentés et prévisions séparés, fiche de repères techniques sourcés.
- **Évolution des acteurs** — histogramme mensuel selon catégorie ou position, modes nouveaux et cumulés, périmètres direct/contexte, légende interactive, liste par période et sources. Les médias et groupes composites ne sont pas comptés dans l'histogramme.
- **Réseau** — nœuds, liens, recherche, catégories, zoom, déplacement et recentrage, panneaux de justification et preuves.

## Corpus et méthode

22 lignes (2–23) du classeur `Data center - Bessé-sur-Braye.xlsx` examinées individuellement, plus 8 compléments publics ciblés. Journal de décision : [rapport](docs/RAPPORT_INITIAL.md) et `data/qualification-audit-20261229.json`. Aucun texte intégral, export de veille ou fichier Excel publié.

- 53 fiches hors projet central, 69 relations, 38 preuves de synthèse, 30 sources ;
- 18 jalons, 14 repères, 6 synthèses des oppositions, 13 vigilances ;
- 22 acteurs directs et 4 acteurs de contexte datés pour les histogrammes ; les fiches non datées restent consultables, les médias sont exclus des calculs.

Les positions sont attribuées et nuancées. La certitude qualifie l’évidence, pas la probabilité d’une opinion. Les MW, volumes d’eau et emplois ne sont pas des mesures. La première référence datée ne prouve pas une première prise de position réelle. La ligne 6 est tronquée dans Excel ; les décisions de justice et les divergences sont explicitement qualifiées.

**Points à vérifier** : compétence juridictionnelle, référé annoncé pour janvier, statut exact du recours eau, pièces préfectorales, capacité électrique et raccordement, prélèvements, biodiversité, clients et emplois.

## Architecture / maintenance

`index.html`, `apps/cards/` et `apps/network/` sont les entrées HTML ; `assets/` contient CSS et JavaScript. Le référentiel unique est dans `data/`, la taxonomie dans `config/`.

- `meta.json` : titre, contexte, date et provenance du corpus.
- `actors.json`, `claims.json`, `relations.json`, `sources.json`, `evidence.json` : identités, positions, relations, sources et résumés factuels référencés.
- `timeline.json` : première apparition documentaire, portée et catégorie.
- `content.json` : état du projet, chiffres et chronologie.
- `cards-content.json` : synthèses et vigilances.
- `qualification-audit-20261229.json` : journal initial de traitement et limites.
- `validate.py`, `tests/smoke.mjs`, `.github/workflows/validate.yml` : validation et tests automatisés.

## Vérification locale

```bash
npm run validate
python3 -m http.server 8000
```

Ouvrir http://localhost:8000. Le protocole `file://` ne permet pas le chargement normal des données.

Les tests vérifient schémas, URL, références, absence de doublons, cinq onglets, filtres, recherche, fiches, preuves, chronologie, trois modes d'évolution, réseau, métriques, zoom et 60 itérations de simulation. Les interactions sont testées dans un DOM simulé ; aucun rendu dans un navigateur local réel n'a pu être contrôlé.
