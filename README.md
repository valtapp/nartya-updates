# nartya-updates

**Le site de téléchargement : https://valtapp.github.io/nartya-updates/**

Tous les utilisateurs passent par ce site. On y trouve les boutons de téléchargement, la FAQ
et les explications d'installation. Ce README donne seulement l'essentiel.

## Cadre commun

Les quatre applications suivent le même cadre. Ce dépôt est le point central : le site public
et les fichiers de version.

1. **Comptes.** Un seul projet Supabase pour les quatre applications, référence
   `fjhkgsmxvecnxoocdnbk`. La connexion par Google est active dans Supabase. Aucun identifiant
   Google n'est écrit dans un dépôt.
2. **Données utilisateurs.** Profils, favoris, listes et progression sont dans Supabase,
   protégés par les règles d'accès. Rien de ces données n'est dans un dépôt public.
3. **Adresse de retour.** Chaque application a la sienne, déclarée dans Supabase,
   **Authentication** puis **URL Configuration**. Google n'a qu'une adresse :
   `https://fjhkgsmxvecnxoocdnbk.supabase.co/auth/v1/callback`.
4. **Téléchargements.** Un seul site, celui-ci : https://valtapp.github.io/nartya-updates/.
   Un fichier de version par application, à la racine du dépôt :

   - `android-release.json` (Nartya)
   - `spotifit-release.json`
   - `capcat-release.json`
   - `discocord-release.json`

### Publier une version

1. Crée une release GitHub avec un tag explicite : `v1.13.29`, `spotifit-v2.4.6`,
   `capcat-v0.2.19`, `discocord-v2.0.7`.
2. Attache le fichier en gardant son nom : `Nartya-Windows-x64.exe`,
   `Nartya-<version>-android.apk`, `Spotifit-Setup-<version>.exe`, `CapCat-Windows-x64.zip`,
   `DiscoCord-Windows-x64.zip`.
3. Ouvre le fichier JSON de l'application, à la racine, et mets à jour en une seule passe :
   - `version` (et `latest` pour Nartya) : le numéro affiché sur la fiche ;
   - `downloadUrl` ou `androidUrl` / `windowsUrl` : le lien de la release ;
   - `size` ou `androidSize` / `windowsSize` : la taille exacte en octets, pas en Mo ;
   - `sha256` ou `androidSha256` / `windowsSha256` : l'empreinte du fichier ;
   - `releasedAt` : la date, par exemple `2026-12-14T06:50:00.000Z` ;
   - `notes` : une phrase courte, en français, visible sur la fiche.
4. Pousse sur `main`. GitHub Pages republie le site en une à deux minutes.

La fiche, le tableau des mises à jour et les compteurs se remplissent tout seuls : rien à
changer dans `index.html`.

Les mêmes valeurs sont recopiées comme secours dans `assets/site.js`, objet `boot` de chaque
application. Elles s'affichent seulement si un fichier JSON ne répond pas. Mets-les à jour en
même temps que le JSON.

### Champs optionnels (le site les lit, les applications les ignorent)

Les champs anciens restent valables. Ces champs sont en plus, et le site fonctionne quand ils
manquent :

- `androidVersion`, `androidSize` (octets), `androidSha256` : version, taille et empreinte de l'APK
  quand elles diffèrent de `version`, `size` et `sha256`.
- `windowsUrl`, `windowsVersion`, `windowsSize` (octets), `windowsSha256` : fichier Windows.
- `androidSignerSha256` : empreinte SHA-256 du certificat qui signe l'APK. Elle s'affiche sous le
  fichier Android.
- `minAndroid` : version d'Android minimale, par exemple `"7.0"`.
- `verifiedAt` : date (`AAAA-MM-JJ`) de la dernière comparaison entre le fichier publié et son
  empreinte. Elle s'affiche en « Vérifié le … ».

## Comment télécharger et installer

1. Ouvre le site : https://valtapp.github.io/nartya-updates/
2. Trouve l'application voulue : Nartya, Spotifit, CapCat ou DiscoCord.
3. Clique sur le bouton **Télécharger** de la bonne version :
   Windows (`.exe` ou `.zip`) ou Android (`.apk`).
4. Lis la FAQ du site (section **Installation**), puis lance le fichier téléchargé.

### Raccourcis par application

- **Nartya** : https://valtapp.github.io/nartya-updates/#nartya
- **Spotifit** : https://valtapp.github.io/nartya-updates/#spotifit
- **CapCat** : https://valtapp.github.io/nartya-updates/#capcat
- **DiscoCord** : https://valtapp.github.io/nartya-updates/#discocord
- **FAQ et installation** : https://valtapp.github.io/nartya-updates/#faq

### Après le téléchargement

- **Fichier `.exe`** : lance-le. Si Windows affiche « Windows a protégé votre ordinateur »,
  clique sur **Informations complémentaires**, puis **Exécuter quand même**. Windows demande
  cela parce que les applications ne sont pas signées par un certificat payant.
- **Fichier `.zip`** : clic droit, **Extraire tout…**, puis lance l'exécutable dans le dossier
  extrait.
- **Fichier `.apk`** : ouvre-le sur le téléphone. Si Android le demande, autorise
  « Installer des applications inconnues », puis appuie sur Installer.

Une nouvelle version s'installe par-dessus l'ancienne. Les données restent en place.

## Version patchée de Nartya

La version patchée n'est pas sur ce site. Elle est dans le dépôt
[valtapp/Nartya-Patch](https://github.com/valtapp/Nartya-Patch). Son README donne la procédure
complète : aller sur le site, télécharger, installer.

Installée en même temps que Nartya, elle remplace la version normale : elles utilisent le même
dossier et les mêmes données.

## Fichiers du site

Les fichiers `.exe`, `.zip` et `.apk` ne sont pas dans ce dépôt. Ils sont attachés aux
[releases GitHub](https://github.com/valtapp/nartya-updates/releases) et la page pointe dessus.

```
index.html              la page d'accueil : fiches, boutons de téléchargement, vérification, FAQ
securite.html           la page sécurité : qui publie, d'où viennent les fichiers, que faire
assets/site.css         le style (thème noir et vert, sans dépendance)
assets/site.js          la logique : lecture des JSON, fiches, copie du sha256, progression
android-release.json    dernier APK Nartya (version, URL, taille, sha256)
spotifit-release.json   dernier installateur Spotifit (version, URL, notes)
capcat-release.json     dernier build CapCat
discocord-release.json  dernier build DiscoCord
```

Le site n'a aucune étape de build : GitHub Pages sert ces fichiers tels quels.

Les applications lisent leur fichier `*-release.json` pour savoir si une nouvelle version
existe.

## Ancienne page d'accueil

L'ancienne page est gardée dans `archive/index-avant-refonte-2026-12.html`, pour référence
seulement. Le site ne la sert pas. Le workflow `restore-index.yml` a été supprimé : il
remettait cette ancienne page à la place de la nouvelle.

## Site

- Branche publiée : `main`, à la racine du dépôt.
- Page d'accueil : `index.html`, sans dépendance ni build.
- Adresse : https://valtapp.github.io/nartya-updates/
