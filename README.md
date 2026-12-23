# Nasser Zenati — Portfolio

Portfolio professionnel bilingue (FR/EN) sur GitHub Pages : automatisation des processus, data & BI, IA et conseil en digitalisation.

## Structure

- `index.html` : page d'accueil, offres, simulateur de valeur, études de cas, parcours, contact. HTML/CSS/JavaScript sans compilation.
- `aegis/demo/` et `aegis/docs/` : démonstration et documentation Aegis.
- Rapports PDF : documents existants, conservés sans modification.
- `tests/calculator.test.cjs` : tests sans dépendance de la logique du simulateur, avec DOM simulé.

## Prévisualisation locale

```sh
python3 -m http.server 8000
```

Ouvrir `http://localhost:8000/` (français) ou `http://localhost:8000/?lang=en` (anglais). Tester plusieurs largeurs d'écran avant chaque publication.

## Simulateur

- Heures libérées/an (équipe) = nombre de collaborateurs × heures manuelles moyennes par personne/semaine × part récupérable × semaines travaillées.
- Mode « heures gagnées » : heures libérées/an = collaborateurs × heures gagnées par personne/semaine × semaines travaillées. Le cas client Customer Success charge les 4 collaborateurs × 8 h/semaine (32 h réallouées/semaine) ; 46 semaines et 50 CHF/h sont des hypothèses éditables, pas des données mesurées chez ce client.
- Valeur annuelle = heures libérées/an (équipe) × coût horaire complet moyen par personne. Coût horaire = (salaire brut + charges employeur + frais indirects éventuels) / heures travaillées ; exemple fictif : 8’000 CHF / 160 h = 50 CHF/h.
- Taux de référence indicatif : 60 % (modifiable selon le processus), sans garantie de résultat.
- 46 semaines par défaut, personnalisables ; CHF est la devise par défaut (marché suisse) ; EUR reste une option de saisie, sans conversion monétaire.
- Les résultats représentent une valeur de temps hypothétique, **pas** des économies garanties. Les coûts de développement et de maintenance ne sont pas inclus.
- Les valeurs restent dans le navigateur ; l'utilisateur peut copier ou ajouter une simulation à un brouillon d'e-mail. Aucun envoi automatique.

```sh
node tests/calculator.test.cjs
```

Le test couvre les calculs individuels et d’équipe, le cas client Customer Success et le mode heures gagnées, les limites, la devise, le changement de langue, la réinitialisation et le message prérempli. Le presse-papiers est simulé ; un test manuel reste requis.

## Maintenance

- Les traductions sont intégrées aux attributs `data-fr` et `data-en` ; modifier les deux versions ensemble. Les libellés dynamiques sont dans l'objet `words` du script.
- Ne pas présenter une évaluation, une simulation ou un prototype comme une garantie de résultat en production.
- Les appels à l'action de contact préparent un e-mail ; vérifier les liens et la disponibilité avant de déployer.
- GoatCounter est conservé comme dans la version précédente. Les valeurs du simulateur ne lui sont pas envoyées par le code de la page.
- Préparer les évolutions sur une branche et ouvrir une pull request avant de fusionner dans `main`.
