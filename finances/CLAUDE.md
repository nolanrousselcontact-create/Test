# Projet : application de finances perso

## Contexte
- Appli pour **moi seul**, sur **mon téléphone Android**. Pas de publication sur les stores.
- Objectif : suivre chaque dépense en temps réel, **épargner chaque mois** et être alerté avant de déraper.
- Ma banque : **BNP Paribas**. Mes revenus sont **fixes**.
- **Mon mois budgétaire va du 20 au 19 du mois suivant** (jour de paie). Tous les calculs, budgets, alertes et bilans suivent ce cycle, jamais le mois calendaire.
- **Je veux une première version utilisable le plus vite possible.** Livre d'abord la V1, puis enrichis.
- **Je débute en code.** Explique chaque étape simplement. Si je dois installer ou lancer quelque chose, donne-moi les commandes exactes et dis-moi comment vérifier que ça marche.

## Stack imposée (budget 0 €)
- **React Native + Expo**.
- **API Gemini** (offre gratuite) pour lire les tickets et faire les analyses.
- Données et photos stockées **localement sur le téléphone** (SQLite). Pas de compte, pas de serveur.
- Clés API dans un fichier `.env`, jamais écrites en dur dans le code.

## Environnement de test
- Mon PC et mon téléphone **ne sont pas sur le même Wi-Fi**.
- **Au quotidien** : je développe et je teste sur un **émulateur Android** (Android Studio) avec Expo Go. Guide-moi pour l'installer la première fois. Pour le scan de ticket, prévois la sélection d'une photo depuis la galerie, la caméra de l'émulateur étant simulée.
- **Régulièrement** (au moins à chaque fonctionnalité liée à la caméra ou aux notifications) : test sur mon vrai téléphone via `npx expo start --tunnel`.
- **À la fin** : génère un **APK installable** avec EAS Build (offre gratuite), pour que l'appli tourne seule sur mon téléphone, sans Expo Go ni PC.

## Les 3 budgets (catégories et montants modifiables dans l'appli)
1. **Épargne** : montant **réservé dès le 20**, comme une charge fixe. Il passe en premier et n'est jamais compté dans ce que je peux dépenser.
2. **Obligatoire** : Loyer et charges · Formation · Abonnements · Courses · Cantine
3. **Plaisir** : Soirée (bar, restaurant, boîte de nuit) · Boof (fast-food, repas dehors) · Sport (padel…) · Vêtements
- Chaque sous-catégorie a son budget. Le total d'un budget = somme de ses sous-catégories.
- Règle : revenus − Épargne − Obligatoire − Plaisir doit être ≥ 0. Sinon, préviens-moi au moment où je règle mes budgets.

## Revenus et aides
- Je saisis mon revenu fixe et mes aides, chacune avec un interrupteur **active / pas encore** (je ne les touche pas encore) :
  - **APL 204 €** → versée **à l'agence** : elle réduit mon virement de loyer (virement = loyer + charges − APL). C'est ce virement qui compte comme dépense.
  - **Prime d'activité 248 €** et **Action Logement 100 €** → versées **sur mon compte** : elles s'ajoutent à mes revenus du cycle.

## V1 — à livrer en premier
1. **Saisie rapide** : ajout manuel (montant, date, libellé, sous-catégorie) en moins de 10 secondes.
2. **Scan de ticket** : photo ou galerie → Gemini extrait le commerçant, la date, l'heure, le montant, et propose une sous-catégorie. Je valide ou corrige en 1 tap.
3. **Budgets et charges fixes** : budget par sous-catégorie, charges fixes datées (loyer, formation, abonnements) qui se répètent à chaque cycle.
4. **Écran d'accueil**, avec 3 indicateurs en grand :
   - **Épargne du cycle** : montant réservé, et si je suis en train de mordre dessus (dépenses qui dépassent Obligatoire + Plaisir) ;
   - **Reste à vivre** : ce que je peux encore dépenser d'ici le 19, une fois l'épargne et les charges fixes restantes réservées, et ce que ça donne **par jour** ;
   - **Budget Plaisir** : dépensé / restant, avec une jauge.
   En dessous : jours restants avant le 20, prochaines charges fixes, dernières dépenses.
5. **Alertes (notifications locales)** :
   - après une dépense Plaisir : « Tu as dépensé 50 € ce soir » ;
   - sous-catégorie à 80 % puis à 100 % de son budget ;
   - « Il te reste 500 €, mais le loyer (X €) et la formation (Y €) arrivent » ;
   - « Attention, tu commences à toucher à ton épargne ».
6. **Bilan IA de fin de cycle** (le 19, dès le 1er cycle) : Gemini analyse le cycle (postes en hausse, dépenses évitables, budgets respectés ou non, épargne tenue ou entamée) puis **propose, si nécessaire, un redimensionnement** : montant d'épargne du prochain cycle, nouveaux montants par sous-catégorie, catégories à créer, fusionner ou supprimer, chaque fois avec la raison. J'accepte ou je refuse **chaque proposition en 1 tap**, et le cycle du 20 démarre avec les budgets validés.

## V2 — après validation de la V1
7. **Dashboard façon Power BI** : donut par budget puis par sous-catégorie, courbe des dépenses cumulées vs budget idéal, barres par semaine, comparaison avec les cycles précédents, historique de l'épargne cycle par cycle, top commerçants, heatmap des jours et heures où je dépense le plus. **Filtres** (cycle, budget, sous-catégorie) qui mettent à jour tous les graphiques, et **drill-down** au tap. Choisis une librairie de graphiques compatible avec Expo Go et justifie ton choix.
8. **Rapprochement** : quand un débit bancaire correspond à un ticket déjà scanné (même montant, date proche), propose de les fusionner pour ne jamais compter une dépense deux fois.
9. **Connexion BNP Paribas** : compare les solutions open banking (DSP2) gratuites ou peu chères qui permettent à un particulier de récupérer ses transactions BNP Paribas. Dis-moi ce qui est réaliste et **ne code rien avant ma validation**. L'architecture doit permettre de brancher cette source sans tout refaire.

## Design
- **Ultra moderne** : mode sombre, cartes arrondies, graphiques animés, chiffres clés lisibles en un coup d'œil. Une couleur par budget (Épargne, Obligatoire, Plaisir), reprise partout.
- **Tout le style** (couleurs, polices, arrondis, espacements) est centralisé dans **un seul fichier de thème**.

## Exigences techniques
- Montants stockés en **centimes** (entiers).
- Une seule fonction centrale calcule les dates de début et de fin d'un cycle (20 → 19), utilisée partout.
- Gestion des erreurs : ticket illisible, quota Gemini dépassé, pas de réseau (la saisie manuelle marche toujours hors ligne).
- **Export CSV** de toutes mes transactions.
- **Mode démo** : 2 à 3 cycles de transactions fictives réalistes, pour tester le dashboard et le bilan IA sans attendre.

## Façon de travailler
- Avance par **petites étapes testables**.
- À la fin de chaque étape, dis-moi quoi tester (sur l'émulateur ou sur mon téléphone), puis **attends ma validation** avant de passer à la suivante.
- Tiens à jour une section « Avancement » à la fin de ce fichier : étapes faites, étape en cours.

## Avancement
### Plan de la V1
- [x] **Étape 0 — Installation et squelette** : projet Expo (SDK 58), thème sombre centralisé (`src/theme.ts`), 4 onglets, fonction centrale de cycle 20 → 19 (`src/lib/cycle.ts`) + tests, montants en centimes (`src/lib/money.ts`).
- [ ] Étape 1 — Base SQLite + catégories par défaut + saisie rapide + liste des dépenses (hors ligne).
- [ ] Étape 2 — Réglages : revenu, aides (active / pas encore, APL déduite du loyer), budgets par sous-catégorie, charges fixes datées, contrôle revenus − budgets ≥ 0.
- [ ] Étape 3 — Écran d'accueil : Épargne, Reste à vivre (+ par jour), jauge Plaisir, jours restants, prochaines charges, dernières dépenses.
- [ ] Étape 4 — Scan de ticket (galerie / photo → Gemini → validation en 1 tap) + gestion des erreurs.
- [ ] Étape 5 — Alertes (notifications locales). Test sur le vrai téléphone.
- [ ] Étape 6 — Bilan IA de fin de cycle + propositions acceptées / refusées en 1 tap.
- [ ] Étape 7 — Export CSV + mode démo.
- [ ] Étape 8 — APK avec EAS Build.

### En cours
- Étape 0 livrée, **en attente de validation** (l'appli s'ouvre sur l'émulateur).
