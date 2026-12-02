# Mes Finances

Application de finances perso (React Native + Expo), pour Android.

## Installation (une seule fois)

### 1. Node.js
Télécharge la version **LTS** sur https://nodejs.org et installe-la (options par défaut).
Vérifie dans un terminal (Windows : touche Windows, tape « PowerShell ») :
```bash
node -v
```
Tu dois voir un numéro, par ex. `v22.x.x`.

### 2. Git
Télécharge-le sur https://git-scm.com et installe-le (options par défaut). Vérifie :
```bash
git --version
```

### 3. Récupérer le code
```bash
git clone https://github.com/nolanrousselcontact-create/Test.git
```
```bash
cd Test
```
```bash
git checkout claude/dazzling-planck-l8bqmp
```
```bash
cd finances
```
```bash
npm install
```
`npm install` télécharge les bibliothèques (quelques minutes). Il doit finir sans ligne `ERR!`.

### 4. Expo Go sur ton téléphone
Installe **Expo Go** depuis le Play Store.

## Lancer l'appli (au quotidien)

1. Dans le dossier `finances`, lance :
   ```bash
   npx expo start --tunnel
   ```
   La première fois, si on te propose d'installer `@expo/ngrok`, tape `y` puis Entrée.
   Le mode `--tunnel` marche même si ton PC et ton téléphone ne sont pas sur le même Wi-Fi.
2. Un QR code s'affiche dans le terminal. Ouvre **Expo Go** → **Scan QR code** → scanne-le.
3. L'appli s'ouvre (la première fois, ça prend environ 30 secondes).

Quand tu modifies le code, l'appli se recharge toute seule sur le téléphone. Pour arrêter : `Ctrl + C` dans le terminal.

## Commandes utiles
```bash
npm test
```
Lance les tests (dates de cycle, montants).
```bash
npm run typecheck
```
Vérifie qu'il n'y a pas d'erreur de type dans le code.

## Où est quoi
- `src/app/` : les écrans (un fichier = un onglet)
- `src/theme.ts` : **tout le style** (couleurs, polices, arrondis, espacements)
- `src/lib/cycle.ts` : la fonction qui calcule les cycles 20 → 19
- `src/lib/money.ts` : montants en centimes
- `CLAUDE.md` : le cahier des charges et l'avancement
