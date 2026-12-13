# nartya-updates

Page de téléchargement et de mise à jour des applications Valt.

Le site est publié par GitHub Pages : **https://valtapp.github.io/nartya-updates/**
Les fichiers `.exe`, `.zip` et `.apk` ne sont pas dans ce dépôt : ils sont attachés aux
[releases GitHub](https://github.com/valtapp/nartya-updates/releases) et la page pointe dessus.

## Applications

| Application | Windows | Android |
|---|---|---|
| Nartya | `Nartya-Windows-x64.exe` | `Nartya-<version>-android.apk` |
| Spotifit | `Spotifit-Setup-<version>.exe` | — |
| CapCat | `CapCat-Windows-x64.zip` | `CapCat-<version>-android.apk` |
| DiscoCord | `DiscoCord-Windows-x64.zip` | `DiscoCord-<version>-android.apk` |
| Netiflix | `Netiflix-Windows-x64.zip` | — |

## Installation

### Windows — fichier `.exe`

1. Télécharge le fichier `.exe` avec le bouton de l'application.
2. Lance-le. Si Windows affiche « Windows a protégé votre ordinateur », clique sur
   **Informations complémentaires**, puis sur **Exécuter quand même**. Les applications ne sont
   pas signées par un certificat payant.
3. Nartya et Spotifit s'installent sans droit administrateur, dans
   `%LOCALAPPDATA%\Programs\<Application>`. L'application s'ouvre à la fin.
4. Pour désinstaller : Paramètres Windows, Applications, l'application, Désinstaller.

Une nouvelle version s'installe par-dessus l'ancienne. Les données ne bougent pas : elles sont
dans `%APPDATA%\<Application>`.

### Windows — fichier `.zip`

1. Télécharge le fichier `.zip`.
2. Fais un clic droit dessus, puis **Extraire tout…**.
3. Ouvre le dossier extrait et lance l'exécutable. Ne lance pas l'exécutable depuis l'intérieur
   du zip : il ne pourrait pas écrire ses fichiers.
4. Garde le dossier : c'est l'application elle-même, il n'y a rien à installer.

### Android — fichier `.apk`

1. Télécharge le fichier `.apk`.
2. Ouvre-le depuis les notifications ou depuis l'application Fichiers.
3. Si Android le demande, autorise « Installer des applications inconnues » pour l'application
   qui ouvre le fichier (Chrome ou Fichiers), puis appuie sur Installer.

Ensuite, Nartya et DiscoCord téléchargent elles-mêmes les nouvelles versions.

### Version patchée de Nartya

La version patchée est une version modifiée de Nartya, avec des correctifs et des améliorations
internes (inclinaison 3D des affiches, lecteur, Cast TV, réseau, mobile). Elle est publiée dans
le dépôt [valtapp/Nartya-Patch](https://github.com/valtapp/Nartya-Patch), pas sur cette page.

Elle s'installe de la même façon que Nartya. Elle occupe le même dossier et lit les mêmes
données (`%APPDATA%\Nartya`), donc favoris, historique et session restent en place. N'installe
pas les deux versions côte à côte : la dernière installée remplace l'autre.

## Fichiers du dépôt

```
index.html              la page du site : présentation, boutons de téléchargement, FAQ
android-release.json    dernier APK Nartya (version, URL, taille, sha256)
spotifit-release.json   dernier installateur Spotifit (version, URL, notes)
capcat-release.json     dernier build CapCat
discocord-release.json  dernier build DiscoCord
```

Les applications lisent leur fichier `*-release.json` pour savoir si une nouvelle version
existe. Le fichier doit donc être mis à jour à chaque publication.

## Publier une nouvelle version

1. Crée une release sur GitHub avec un tag explicite, par exemple `v1.13.29` pour Nartya ou
   `spotifit-v2.4.0` pour Spotifit.
2. Attache les fichiers en gardant les noms du tableau ci-dessus : la page et les applications
   s'appuient sur ces noms.
3. Mets à jour le fichier `*-release.json` de l'application : `version`, `latest`,
   `downloadUrl`, `sizeMb` et `sha256`.
4. Mets à jour les liens et les numéros de version dans `index.html` (sections Spotifit, CapCat,
   Nartya, DiscoCord).
5. Pousse sur `main`. GitHub Pages republie le site en une à deux minutes.

## Site

- Branche publiée : `main`, à la racine du dépôt.
- Page d'accueil : `index.html`, sans dépendance ni build.
- Adresse : https://valtapp.github.io/nartya-updates/
