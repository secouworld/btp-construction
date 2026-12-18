# Estimation simple de peinture

`examples/peinture/` calcule la surface d’un ou plusieurs murs identiques, la surface nette après déduction des ouvertures et un volume théorique selon le rendement et le nombre de couches saisis.

## Utilisation

1. Ouvrir `examples/peinture/index.html` dans un navigateur moderne, ou installer Python 3 et lancer `python src/main.py` depuis la racine.
2. Saisir largeur et hauteur en mètres, le nombre de murs identiques, la surface totale des ouvertures, le rendement indiqué sur l’emballage en m²/L et le nombre de couches.
3. Vérifier les unités et hypothèses. Le résultat indique le volume théorique sans majoration ni marge.
4. Exporter le résultat en CSV si besoin.

Les données sont calculées dans le navigateur sans réseau ni stockage. Ce n’est ni un devis, ni une garantie de quantité, ni une méthode de conception; l’absorption, le support, les outils, la sous-couche et les conditions réelles font varier le besoin. Utiliser les informations du fabricant et demander un professionnel si nécessaire.

Cet outil ne calcule aucun élément porteur, structure, câblage, plomberie ou dimensionnement de sécurité. Le projet libre [FreeCAD](https://github.com/FreeCAD/FreeCAD) cité dans [`RESSOURCES.md`](../RESSOURCES.md) est une référence CAO, pas une certification de plans ou de normes.

## Vérification

Depuis la racine : `node --test tests/paint-estimator.test.cjs` et `python src/main.py --help`.
