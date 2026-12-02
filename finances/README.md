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

### 4. Android Studio et l'émulateur
1. Télécharge Android Studio sur https://developer.android.com/studio et installe-le avec les options par défaut (il installe aussi le SDK Android).
2. Au premier lancement, laisse l'assistant **Standard** tout télécharger.
3. Sur l'écran d'accueil : **More Actions** → **Virtual Device Manager** → **+** (Create Virtual Device).
4. Choisis **Pixel 8** (ou un autre Pixel) → **Next** → choisis l'image système la plus récente (clique sur l'icône de téléchargement à côté) → **Next** → **Finish**.
5. Clique sur ▶ à côté du téléphone virtuel : un téléphone Android s'affiche à l'écran.

## Lancer l'appli (au quotidien)

1. Démarre l'émulateur (Android Studio → Virtual Device Manager → ▶).
2. Dans le dossier `finances` :
   ```bash
   npx expo start
   ```
3. Quand le QR code s'affiche, appuie sur la touche **`a`**. La première fois, Expo installe **Expo Go** sur l'émulateur, puis ouvre l'appli.

Quand tu modifies le code, l'appli se recharge toute seule. Pour arrêter : `Ctrl + C` dans le terminal.

### Sur ton vrai téléphone
1. Installe **Expo Go** depuis le Play Store.
2. Lance :
   ```bash
   npx expo start --tunnel
   ```
   (La première fois, accepte l'installation de `@expo/ngrok` en tapant `y`.)
3. Ouvre Expo Go → **Scan QR code** → scanne le QR code du terminal.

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
