# 📋 Liste Complète des Composants et Fichiers

## 🎯 Modèles de Données (4 fichiers)

### 1. formateur.model.ts
**Emplacement** : `src/app/models/formateur.model.ts`  
**Description** : Interface TypeScript pour les formateurs  
**Propriétés** :
- id, nom, prénom, email, téléphone, CIN
- photo (URL), cv (URL)
- specialites (tableau de strings)

### 2. formation.model.ts
**Emplacement** : `src/app/models/formation.model.ts`  
**Description** : Interface pour les formations + Enum NiveauFormation  
**Propriétés** :
- id, titre, description, chargeHoraire
- programmePdf (URL), niveau (enum)
- categories (tableau), motsCles (tableau)

### 3. candidat.model.ts
**Emplacement** : `src/app/models/candidat.model.ts`  
**Description** : Interface pour les candidats  
**Propriétés** :
- id, nom, prénom, email, CIN
- photo (URL), motDePasse

### 4. session.model.ts
**Emplacement** : `src/app/models/session.model.ts`  
**Description** : Interface Session + InscriptionCandidat  
**Propriétés** :
- id, formationId, formateurIds (tableau)
- dateDebut, dateFin, description
- candidatsInscrits (tableau), maxInscrits (15)

---

## 🔧 Services (1 fichier)

### storage.service.ts
**Emplacement** : `src/app/services/storage.service.ts`  
**Description** : Service de gestion LocalStorage avec CRUD complet  
**Fonctionnalités** :
- ✅ CRUD Formateurs (get, add, update, delete)
- ✅ CRUD Formations (get, add, update, delete, search)
- ✅ CRUD Candidats (get, add, update, delete)
- ✅ CRUD Sessions (get, add, update, delete)
- ✅ Inscription aux sessions avec limite de 15
- ✅ Recherche de formations par mots-clés
- ✅ Filtrage par catégories
- ✅ Initialisation avec données par défaut
- ✅ Génération d'IDs uniques

---

## 🌐 Composants Publics (6 composants = 18 fichiers)

### 1. Navbar Component
**Emplacement** : `src/app/components/public/navbar/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Barre de navigation principale  
**Fonctionnalités** :
- Logo et titre de l'application
- Liens : Accueil, Formations, Catégories
- Lien spécial vers Administration
- Responsive avec Material Design

### 2. Home Component
**Emplacement** : `src/app/components/public/home/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Page d'accueil de l'application  
**Fonctionnalités** :
- Section hero avec message de bienvenue
- Barre de recherche de formations
- Statistiques (formations, sessions, formateurs, catégories)
- Affichage des formations populaires
- Navigation vers les détails

### 3. Formations List Component
**Emplacement** : `src/app/components/public/formations-list/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Liste de toutes les formations  
**Fonctionnalités** :
- Affichage de toutes les formations en grille
- Recherche par mots-clés en temps réel
- Affichage du niveau avec couleurs
- Catégories et mots-clés
- Navigation vers les détails

### 4. Formation Detail Component
**Emplacement** : `src/app/components/public/formation-detail/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Détails d'une formation et ses sessions  
**Fonctionnalités** :
- Affichage complet de la formation
- Liste des sessions disponibles
- Informations sur les formateurs
- Bouton d'inscription (désactivé si complet)
- Badge du nombre d'inscrits
- Ouverture du dialog d'inscription

### 5. Categories Component
**Emplacement** : `src/app/components/public/categories/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Liste des catégories de formations  
**Fonctionnalités** :
- Affichage en grille des catégories
- Compteur de formations par catégorie
- Navigation vers la recherche par catégorie
- Design avec icônes Material

### 6. Inscription Dialog Component
**Emplacement** : `src/app/components/public/inscription-dialog/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Dialog d'inscription à une session  
**Fonctionnalités** :
- Formulaire d'inscription (nom, prénom, email)
- Validation en temps réel
- Affichage de la formation et dates de session
- Boutons Annuler / Confirmer

---

## 🔐 Composants Admin (10 composants = 30 fichiers)

### 1. Admin Layout Component
**Emplacement** : `src/app/components/admin/admin-layout/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Layout principal de l'espace admin  
**Fonctionnalités** :
- Sidebar de navigation avec gradient violet
- Menu : Dashboard, Formations, Formateurs, Sessions, Candidats
- Lien retour vers le site public
- Zone de contenu principale avec routing

### 2. Dashboard Component
**Emplacement** : `src/app/components/admin/dashboard/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Tableau de bord administrateur  
**Fonctionnalités** :
- Statistiques en cartes (formations, formateurs, sessions, candidats)
- Tableau des sessions récentes
- Liens rapides vers les gestions
- Design avec icônes colorées

### 3. Formations List Component (Admin)
**Emplacement** : `src/app/components/admin/formations-list/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Liste des formations pour l'admin  
**Fonctionnalités** :
- Tableau avec toutes les formations
- Colonnes : Titre, Niveau, Charge horaire, Catégories
- Boutons Modifier / Supprimer
- Bouton "Nouvelle formation"
- Confirmation de suppression

### 4. Formations Form Component
**Emplacement** : `src/app/components/admin/formations-form/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Formulaire de création/modification formation  
**Fonctionnalités** :
- Mode création ET modification
- Champs : Titre, Description, Charge horaire, Niveau
- Programme PDF (URL)
- Catégories avec chips (ajout/suppression)
- Mots-clés avec chips (ajout/suppression)
- Validation complète

### 5. Formateurs List Component
**Emplacement** : `src/app/components/admin/formateurs-list/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Liste des formateurs  
**Fonctionnalités** :
- Tableau avec tous les formateurs
- Colonnes : Nom, Email, Téléphone, Spécialités
- Boutons Modifier / Supprimer
- Bouton "Nouveau formateur"

### 6. Formateurs Form Component
**Emplacement** : `src/app/components/admin/formateurs-form/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Formulaire formateurs  
**Fonctionnalités** :
- Champs : Nom, Prénom, Email, Téléphone, CIN
- Photo (URL), CV (URL)
- Spécialités avec chips
- Validation email et champs requis

### 7. Sessions List Component
**Emplacement** : `src/app/components/admin/sessions-list/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Liste des sessions  
**Fonctionnalités** :
- Tableau avec toutes les sessions
- Colonnes : Formation, Formateurs, Dates, Inscrits
- Badge coloré selon disponibilité
- Affichage nom de formation et formateurs

### 8. Sessions Form Component
**Emplacement** : `src/app/components/admin/sessions-form/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Formulaire sessions  
**Fonctionnalités** :
- Sélection de formation (dropdown)
- Sélection formateurs (multi-select, max 2)
- Dates de début et fin
- Description de la session
- Affichage des candidats inscrits (mode édition)

### 9. Candidats List Component
**Emplacement** : `src/app/components/admin/candidats-list/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Liste des candidats  
**Fonctionnalités** :
- Tableau avec tous les candidats
- Colonnes : Nom, Email, CIN
- Boutons Modifier / Supprimer

### 10. Candidats Form Component
**Emplacement** : `src/app/components/admin/candidats-form/`  
**Fichiers** : `.html`, `.ts`, `.scss`  
**Description** : Formulaire candidats  
**Fonctionnalités** :
- Champs : Nom, Prénom, Email, CIN
- Photo (URL), Mot de passe
- Validation email

---

## ⚙️ Configuration et Fichiers Principaux

### app.component.*
**Emplacement** : `src/app/`  
**Description** : Composant racine de l'application  
**Contenu** : Navbar + Router outlet

### app.module.ts
**Emplacement** : `src/app/app.module.ts`  
**Description** : Module principal Angular  
**Contenu** :
- Déclaration de tous les composants
- Import des modules Angular Material
- Import FormsModule et ReactiveFormsModule
- Configuration du service StorageService

### app-routing.module.ts
**Emplacement** : `src/app/app-routing.module.ts`  
**Description** : Configuration du routing  
**Routes** :
- Routes publiques (/, /formations, /formation/:id, /categories)
- Routes admin (/admin-space/*)
- Redirection des routes inconnues

### index.html
**Emplacement** : `src/index.html`  
**Description** : Page HTML principale  
**Contenu** :
- Meta tags
- Liens vers Google Fonts (Roboto)
- Liens vers Material Icons
- Tag `<app-root>`

### main.ts
**Emplacement** : `src/main.ts`  
**Description** : Point d'entrée de l'application  
**Contenu** : Bootstrap du module principal

### styles.scss
**Emplacement** : `src/styles.scss`  
**Description** : Styles globaux  
**Contenu** :
- Import du thème Material (indigo-pink)
- Styles de base (reset CSS)
- Classes utilitaires pour snackbars

### angular.json
**Emplacement** : `angular.json`  
**Description** : Configuration Angular CLI  
**Contenu** : Configuration du build, serve, styles, assets

### package.json
**Emplacement** : `package.json`  
**Description** : Dépendances npm  
**Contenu** :
- Angular 17
- Angular Material
- Scripts npm (start, build, test)

### tsconfig.json
**Emplacement** : `tsconfig.json`  
**Description** : Configuration TypeScript  
**Contenu** : Options du compilateur TS

---

## 📚 Documentation (6 fichiers)

1. **README.md** : Documentation principale complète
2. **QUICKSTART.md** : Guide de démarrage rapide
3. **STRUCTURE.md** : Architecture détaillée du projet
4. **SUMMARY.md** : Résumé global
5. **START.md** : Instructions simples de démarrage
6. **COMMANDS.md** : Commandes Angular CLI
7. **COMPONENTS.md** : Ce fichier

---

## 🔧 Scripts et Utilitaires

### install.ps1
**Emplacement** : `install.ps1`  
**Description** : Script PowerShell d'installation automatique  
**Fonctionnalités** :
- Vérification de Node.js
- Installation d'Angular CLI
- Installation des dépendances
- Messages colorés avec résumé

---

## 📊 Statistiques du Projet

- **Total de fichiers** : ~70 fichiers
- **Composants** : 16 (6 publics + 10 admin)
- **Services** : 1 (StorageService)
- **Modèles** : 4 interfaces
- **Routes** : 20+ routes configurées
- **Modules Material** : 14 modules importés

---

## 🎨 Technologies Utilisées

- **Angular 17** : Framework
- **TypeScript** : Langage
- **SCSS** : Préprocesseur CSS
- **Angular Material** : UI Components
- **Reactive Forms** : Gestion formulaires
- **Angular Router** : Navigation
- **LocalStorage API** : Persistence données

---

**Application complète et professionnelle ! 🚀**
