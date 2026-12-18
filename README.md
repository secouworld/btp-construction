# BTP & Construction

Outils simples de préparation et de suivi, sans calcul de structure ni conseil de sécurité.

## Estimateur de surface peinte

`examples/peinture/` calcule une surface nette de murs identiques et un volume théorique de peinture à partir des dimensions, ouvertures, couches et rendement que l’utilisateur saisit.

Ouvrir `examples/peinture/index.html` directement ou lancer `python src/main.py` depuis la racine, puis visiter `http://127.0.0.1:8000/examples/peinture/`. Le serveur local n’écoute que sur `127.0.0.1`. Guide et limites : [`docs/ESTIMATION-PEINTURE.md`](docs/ESTIMATION-PEINTURE.md).

Ce calcul indicatif ne constitue ni un devis ni un dimensionnement de bâtiment et ne garantit pas la quantité à acheter. Utiliser les indications du produit et vérifier les mesures sur place.

## Ressources

- [`docs/PREPARER-RENOVATION-FRANCE.md`](docs/PREPARER-RENOVATION-FRANCE.md) : étapes de préparation et sources publiques françaises.
- [`RESSOURCES.md`](RESSOURCES.md) : projet libre FreeCAD; une conception CAO n’est pas une certification structurelle.
- [`tests/paint-estimator.test.cjs`](tests/paint-estimator.test.cjs) : tests de surface, hypothèses et export.

**Catégorie :** Logiciel
**Secteur :** Métiers — BTP & Construction
**Dépôt :** https://github.com/secouworld/btp-construction
Suivi central : https://github.com/secouworld/github-sync/blob/main/GITHUB_PROJECTS_SYNC.md
