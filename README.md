# Gestion des Sessions de Formation

Application Angular complète pour la gestion de sessions de formation avec interface publique et espace administration.

## 🎯 Fonctionnalités

### Partie Publique
- **Accueil** : Vue d'ensemble avec statistiques et formations populaires
- **Recherche de formations** : Par mots-clés avec résultats en temps réel
- **Navigation par catégories** : Organisation thématique des formations
- **Détails de formation** : Affichage complet avec sessions disponibles
- **Inscription aux sessions** : Formulaire d'inscription avec limite de 15 participants
- Interface responsive et moderne avec Angular Material

### Espace Administration (/admin-space)
- **Dashboard** : Statistiques globales et aperçu des sessions récentes
- **CRUD Formations** : Gestion complète (titre, description, niveau, catégories, mots-clés)
- **CRUD Formateurs** : Gestion des formateurs avec spécialités
- **CRUD Sessions** : Création et gestion des sessions avec formateurs associés
- **CRUD Candidats** : Gestion des candidats inscrits
- Interface d'administration avec sidebar de navigation

## 🛠️ Technologies Utilisées

- **Angular 17** : Framework principal
- **Angular Material** : Composants UI
- **TypeScript** : Typage fort
- **SCSS** : Styles
- **LocalStorage** : Stockage de données côté client
- **Reactive Forms** : Gestion des formulaires
- **Angular Router** : Navigation

## 📋 Prérequis

- Node.js (version 20.19+ ou 22.12+)
- npm ou yarn
- Angular CLI (`npm install -g @angular/cli`)

## 🚀 Installation et Démarrage

### 1. Installer les dépendances
```bash
npm install
```

### 2. Lancer l'application en mode développement
```bash
npm start
# ou
ng serve
```

L'application sera accessible sur : **http://localhost:4200**

### 3. Build pour la production
```bash
npm run build
# ou
ng build --configuration production
```

Les fichiers de production seront dans le dossier `dist/gestion-sessions/`

## 📁 Structure du Projet

```
src/
├── app/
│   ├── models/                    # Modèles TypeScript
│   │   ├── formateur.model.ts
│   │   ├── formation.model.ts
│   │   ├── candidat.model.ts
│   │   └── session.model.ts
│   │
│   ├── services/                  # Services Angular
│   │   └── storage.service.ts     # Service de gestion LocalStorage
│   │
│   ├── components/
│   │   ├── public/                # Composants publics
│   │   │   ├── navbar/
│   │   │   ├── home/
│   │   │   ├── formations-list/
│   │   │   ├── formation-detail/
│   │   │   ├── categories/
│   │   │   └── inscription-dialog/
│   │   │
│   │   └── admin/                 # Composants admin
│   │       ├── admin-layout/
│   │       ├── dashboard/
│   │       ├── formations-list/
│   │       ├── formations-form/
│   │       ├── formateurs-list/
│   │       ├── formateurs-form/
│   │       ├── sessions-list/
│   │       ├── sessions-form/
│   │       ├── candidats-list/
│   │       └── candidats-form/
│   │
│   ├── app.component.*            # Composant racine
│   ├── app.module.ts              # Module principal
│   └── app-routing.module.ts      # Configuration du routing
│
├── styles.scss                    # Styles globaux
├── index.html                     # Page HTML principale
└── main.ts                        # Point d'entrée de l'application
```

## 🗺️ Routes de l'Application

### Routes Publiques
- `/` - Accueil
- `/formations` - Liste des formations
- `/formation/:id` - Détails d'une formation
- `/categories` - Liste des catégories

### Routes Administration
- `/admin-space` - Dashboard
- `/admin-space/formations` - Liste des formations
- `/admin-space/formations/new` - Créer une formation
- `/admin-space/formations/edit/:id` - Modifier une formation
- `/admin-space/formateurs` - Liste des formateurs
- `/admin-space/formateurs/new` - Créer un formateur
- `/admin-space/formateurs/edit/:id` - Modifier un formateur
- `/admin-space/sessions` - Liste des sessions
- `/admin-space/sessions/new` - Créer une session
- `/admin-space/sessions/edit/:id` - Modifier une session
- `/admin-space/candidats` - Liste des candidats
- `/admin-space/candidats/new` - Créer un candidat
- `/admin-space/candidats/edit/:id` - Modifier un candidat

## 💾 Stockage des Données

Toutes les données sont stockées dans le **LocalStorage** du navigateur :
- `formateurs` : Liste des formateurs
- `formations` : Liste des formations
- `candidats` : Liste des candidats
- `sessions` : Liste des sessions

### Données par défaut

L'application initialise automatiquement des données d'exemple au premier lancement :
- 2 formateurs
- 3 formations
- 2 sessions

## 🔑 Fonctionnalités Clés

### 1. Limitation des Inscriptions
- Chaque session est limitée à **15 inscrits maximum**
- Le bouton d'inscription se désactive automatiquement quand la limite est atteinte
- Badge visuel indiquant le nombre d'inscrits

### 2. Recherche Intelligente
- Recherche par mots-clés dans le titre, description et tags
- Filtrage en temps réel
- Navigation par catégories

### 3. Validation des Formulaires
- Validation en temps réel avec messages d'erreur
- Champs obligatoires marqués
- Validation des emails

### 4. Interface Moderne
- Design Material Design
- Animations fluides
- Interface responsive
- Thème cohérent avec dégradés de couleurs

## 🎨 Personnalisation

### Modifier les Couleurs
Éditez le fichier `src/styles.scss` pour personnaliser le thème Angular Material.

### Modifier les Données Initiales
Éditez la méthode `initializeData()` dans `src/app/services/storage.service.ts`.

## 📝 Modèles de Données

### Formateur
```typescript
{
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  cin: string;
  photo: string;
  cv: string;
  specialites: string[];
}
```

### Formation
```typescript
{
  id: string;
  titre: string;
  description: string;
  chargeHoraire: number;
  programmePdf: string;
  niveau: 'débutant' | 'intermédiaire' | 'avancé';
  categories: string[];
  motsCles: string[];
}
```

### Session
```typescript
{
  id: string;
  formationId: string;
  formateurIds: string[];
  dateDebut: string;
  dateFin: string;
  description: string;
  candidatsInscrits: InscriptionCandidat[];
  maxInscrits: 15;
}
```

### Candidat
```typescript
{
  id: string;
  nom: string;
  prenom: string;
  email: string;
  cin: string;
  photo: string;
  motDePasse: string;
}
```

## 🐛 Dépannage

### L'application ne démarre pas
- Vérifiez que Node.js est installé : `node --version`
- Vérifiez que Angular CLI est installé : `ng version`
- Supprimez `node_modules` et réinstallez : `rm -rf node_modules && npm install`

### Erreur de compilation TypeScript
- Vérifiez la version de TypeScript : elle doit être compatible avec Angular 17
- Exécutez : `npm install typescript@~5.2.2`

### Les données ne persistent pas
- Vérifiez que le LocalStorage est activé dans votre navigateur
- Ouvrez la console (F12) et vérifiez l'onglet "Application" > "Local Storage"

## 📄 Licence

Ce projet est fourni à des fins éducatives.

## 👨‍💻 Auteur

Développé comme solution complète pour la gestion de sessions de formation.

---

**Note** : Cette application utilise uniquement le LocalStorage pour le stockage des données. Pour un environnement de production, il est recommandé d'utiliser une vraie base de données et une API backend.
