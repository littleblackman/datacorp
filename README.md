# Data Corp : qui a tué Léon Ksum ?

Serious game d'enquête pour apprendre à analyser des données avec Excel.

Le PDG de Data Corp a été empoisonné. Dix employés étaient présents ce jour-là.
Les joueurs ont trois heures pour trouver le coupable en exploitant des e-mails,
des relevés bancaires, des dossiers RH et un rapport d'autopsie.

Tous les personnages, documents et données sont fictifs.

## Déroulé

| Étape | Mission | Sources |
|---|---|---|
| 1. Identification des suspects | Passer de 10 employés à 3 suspects | Site de l'entreprise, e-mails, fiches du personnel |
| 2. Réduction des suspects | Passer de 3 suspects à 2 | Rapport d'autopsie, composition des poisons, dossiers médicaux |
| 3. Détermination du coupable | Vérifier les mobiles restants | Relevé bancaire, communication de crise, réseau social « Instalike » |

Chaque étape se débloque avec un code donné par le formateur, à saisir sur la page « Entrer un code ».
Un code formateur ouvre toutes les étapes d'un coup. Le bouton « Reset » du menu
remet la partie à zéro.

### Codes

| Code | Ouvre |
|---|---|
| `ksum` | Étape 1 |
| `poison` | Étape 2 |
| `instalike` | Étape 3 |
| `DATA-X24-SG` | Toutes les étapes et le guide avec les solutions (formateur) |

Les codes des trois étapes sont aussi sur la page d'accueil, pour jouer sans formateur.

## Compétences travaillées

- Filtres, tris et mise en forme conditionnelle
- `SOMME`, `SOMME.SI`, `MOYENNE`, `NB`, `NB.SI`
- `RECHERCHE`, `RECHERCHEV`
- Fonctions de date et tableaux croisés dynamiques

## Jouer

En ligne : <https://littleblackman.github.io/datacorp/>

En local : ouvrir `index.html` dans un navigateur. Il n'y a rien à installer,
il faut seulement un accès à Internet pour les styles et les icônes (Bulma et Font Awesome).

La progression est gardée dans le navigateur. Sur un poste partagé, cliquer sur
« Reset » avant de commencer une nouvelle partie.

## Formateurs

Le guide, avec les codes et les solutions, est dans
`public/assets/data/DATACORP_INVESTIGATION_Instructions_formateurs.pdf`.
Il est aussi accessible depuis le dashboard après avoir saisi le code formateur.

Les codes et ce guide sont publics : un joueur qui fouille le dépôt peut les trouver.

## Organisation du code

Site statique, en HTML et JavaScript sans dépendance à installer.

```
*.html                   pages du jeu et du faux site de l'entreprise
public/assets/js/jeu.js  codes, progression et accès aux étapes
public/assets/data/      documents de l'enquête
public/assets/img/       images
```

## Auteur

Sandy Razafitrimo, [etsik](https://etsik.com)
