# boutique-react

Mini-boutique en React et TypeScript : catalogue, recherche, filtre et panier.

## Lancer le projet

```bash
npm install
npm run dev
```

## Comparaison des deux ateliers

**Combien de fois écrivait-on afficherPanier() ou afficherCatalogue() ?**
Dans l'atelier 1 : Dans l'atelier 1 : 4 appels directs (3 afficherPanier() et 1 afficherCatalogue()), plus afficherCatalogue donné 2 fois aux écouteurs. Dans l'atelier 2 : aucun, car React réaffiche la page quand un état change.. Dans l'atelier 2 : aucune, car React réaffiche la page quand un état change.

**Quels fichiers sont identiques ? Pourquoi ?**
types.ts, catalogue.ts, outils.ts et panier.ts. Ils contiennent des données et des calculs, sans manipulation de la page.

**Un avantage et une difficulté de React**
Avantage : l'affichage se met à jour tout seul.
Difficulté : faire passer les fonctions d'un composant à l'autre avec les props.