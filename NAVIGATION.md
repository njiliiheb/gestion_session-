# 🗺️ Carte de Navigation de l'Application

## 🌐 URLs Complètes de l'Application

### Base URL
```
http://localhost:4200
```

---

## 📍 PARTIE PUBLIQUE

### 1. Page d'Accueil
```
http://localhost:4200/
```
**Contenu** :
- Hero section avec message de bienvenue
- Barre de recherche de formations
- Statistiques (4 cartes : formations, sessions, formateurs, catégories)
- Formations populaires (3 premières)

**Actions** :
- Rechercher une formation → Redirige vers `/formations?search=...`
- Cliquer sur une formation → Redirige vers `/formation/:id`

---

### 2. Liste des Formations
```
http://localhost:4200/formations
```
**Contenu** :
- Toutes les formations en grille
- Barre de recherche en temps réel
- Badges de niveau (débutant/intermédiaire/avancé)
- Catégories et mots-clés

**Actions** :
- Voir détails → Redirige vers `/formation/:id`

**Avec recherche** :
```
http://localhost:4200/formations?search=angular
```

---

### 3. Détails d'une Formation
```
http://localhost:4200/formation/1
```
**Contenu** :
- Informations complètes de la formation
- Sessions disponibles pour cette formation
- Nom(s) des formateurs par session
- Compteur d'inscrits (x/15)

**Actions** :
- S'inscrire → Ouvre dialog d'inscription
- Retour → Retourne à `/formations`

---

### 4. Catégories
```
http://localhost:4200/categories
```
**Contenu** :
- Grille de toutes les catégories
- Nombre de formations par catégorie
- Icônes Material

**Actions** :
- Cliquer sur une catégorie → Redirige vers `/formations?search=categorie`

---

## 🔐 ESPACE ADMINISTRATION

### Base Admin URL
```
http://localhost:4200/admin-space
```

---

### 1. Dashboard Admin
```
http://localhost:4200/admin-space
```
**Contenu** :
- 4 cartes statistiques (formations, formateurs, sessions, candidats)
- Tableau des sessions récentes
- Liens rapides vers chaque gestion

---

### 2. Gestion des Formations

#### Liste
```
http://localhost:4200/admin-space/formations
```
**Tableau avec** : Titre, Niveau, Charge horaire, Catégories, Actions

#### Créer
```
http://localhost:4200/admin-space/formations/new
```
**Formulaire** : Titre, Description, Charge horaire, Niveau, Programme PDF, Catégories, Mots-clés

#### Modifier
```
http://localhost:4200/admin-space/formations/edit/1
```
**Formulaire pré-rempli** avec les données existantes

---

### 3. Gestion des Formateurs

#### Liste
```
http://localhost:4200/admin-space/formateurs
```
**Tableau avec** : Nom complet, Email, Téléphone, Spécialités, Actions

#### Créer
```
http://localhost:4200/admin-space/formateurs/new
```
**Formulaire** : Nom, Prénom, Email, Téléphone, CIN, Photo, CV, Spécialités

#### Modifier
```
http://localhost:4200/admin-space/formateurs/edit/1
```

---

### 4. Gestion des Sessions

#### Liste
```
http://localhost:4200/admin-space/sessions
```
**Tableau avec** : Formation, Formateurs, Dates, Inscrits (x/15), Actions

#### Créer
```
http://localhost:4200/admin-space/sessions/new
```
**Formulaire** : Formation (select), Formateurs (multi-select), Date début, Date fin, Description

#### Modifier
```
http://localhost:4200/admin-space/sessions/edit/1
```
**+ Affichage** de la liste des candidats inscrits

---

### 5. Gestion des Candidats

#### Liste
```
http://localhost:4200/admin-space/candidats
```
**Tableau avec** : Nom complet, Email, CIN, Actions

#### Créer
```
http://localhost:4200/admin-space/candidats/new
```
**Formulaire** : Nom, Prénom, Email, CIN, Photo, Mot de passe

#### Modifier
```
http://localhost:4200/admin-space/candidats/edit/1
```

---

## 🎯 Flux de Navigation Typiques

### Scénario 1 : Inscription à une Session (Utilisateur Public)

```
1. / (Accueil)
   ↓ Cliquer sur "Explorer les formations"
2. /formations (Liste)
   ↓ Cliquer sur "Voir détails"
3. /formation/1 (Détails + Sessions)
   ↓ Cliquer sur "S'inscrire"
4. Dialog d'inscription
   ↓ Remplir le formulaire
5. Confirmation → Snackbar de succès
   ↓ Session mise à jour dans LocalStorage
```

---

### Scénario 2 : Créer une Nouvelle Formation (Admin)

```
1. /admin-space (Dashboard)
   ↓ Cliquer sur "Gérer" dans la carte Formations
2. /admin-space/formations (Liste)
   ↓ Cliquer sur "Nouvelle formation"
3. /admin-space/formations/new (Formulaire)
   ↓ Remplir tous les champs
   ↓ Ajouter catégories et mots-clés
4. Cliquer sur "Créer"
   ↓ Formation sauvegardée dans LocalStorage
5. Retour à /admin-space/formations
   ↓ Snackbar de confirmation
```

---

### Scénario 3 : Créer une Session pour une Formation (Admin)

```
1. /admin-space/sessions
   ↓ Cliquer sur "Nouvelle session"
2. /admin-space/sessions/new
   ↓ Sélectionner une formation existante
   ↓ Sélectionner 1 ou 2 formateurs
   ↓ Définir les dates
   ↓ Ajouter une description
3. Cliquer sur "Créer"
   ↓ Session créée avec maxInscrits = 15
   ↓ candidatsInscrits = []
4. Retour à /admin-space/sessions
```

---

### Scénario 4 : Recherche de Formation (Public)

```
1. / (Accueil)
   ↓ Taper "Angular" dans la recherche
   ↓ Appuyer sur Entrée
2. /formations?search=angular
   ↓ Affichage filtré en temps réel
   ↓ Voir détails
3. /formation/1
```

---

### Scénario 5 : Navigation par Catégorie (Public)

```
1. / (Accueil)
   ↓ Cliquer sur "Catégories" dans navbar
2. /categories
   ↓ Cliquer sur "Développement Web"
3. /formations?search=Développement Web
   ↓ Formations filtrées par catégorie
```

---

## 🔄 Redirections Automatiques

### Route inconnue
```
http://localhost:4200/nimporte-quoi
→ Redirige vers /
```

---

## 📊 Structure des URLs (Arbre)

```
localhost:4200/
│
├── / .................................................... Accueil
├── /formations .......................................... Liste formations
├── /formation/:id ....................................... Détails formation
├── /categories .......................................... Liste catégories
│
└── /admin-space ......................................... ESPACE ADMIN
    │
    ├── / ................................................ Dashboard
    │
    ├── /formations ...................................... Liste formations
    │   ├── /new ......................................... Créer formation
    │   └── /edit/:id .................................... Modifier formation
    │
    ├── /formateurs ...................................... Liste formateurs
    │   ├── /new ......................................... Créer formateur
    │   └── /edit/:id .................................... Modifier formateur
    │
    ├── /sessions ........................................ Liste sessions
    │   ├── /new ......................................... Créer session
    │   └── /edit/:id .................................... Modifier session
    │
    └── /candidats ....................................... Liste candidats
        ├── /new ......................................... Créer candidat
        └── /edit/:id .................................... Modifier candidat
```

---

## 🎨 Composants par URL

| URL | Composant | Layout |
|-----|-----------|--------|
| `/` | HomeComponent | Public |
| `/formations` | FormationsListComponent | Public |
| `/formation/:id` | FormationDetailComponent | Public |
| `/categories` | CategoriesComponent | Public |
| `/admin-space` | DashboardComponent | AdminLayout |
| `/admin-space/formations` | FormationsListComponent (Admin) | AdminLayout |
| `/admin-space/formations/new` | FormationsFormComponent | AdminLayout |
| `/admin-space/formations/edit/:id` | FormationsFormComponent | AdminLayout |
| `/admin-space/formateurs` | FormateursListComponent | AdminLayout |
| `/admin-space/formateurs/new` | FormateursFormComponent | AdminLayout |
| `/admin-space/formateurs/edit/:id` | FormateursFormComponent | AdminLayout |
| `/admin-space/sessions` | SessionsListComponent | AdminLayout |
| `/admin-space/sessions/new` | SessionsFormComponent | AdminLayout |
| `/admin-space/sessions/edit/:id` | SessionsFormComponent | AdminLayout |
| `/admin-space/candidats` | CandidatsListComponent | AdminLayout |
| `/admin-space/candidats/new` | CandidatsFormComponent | AdminLayout |
| `/admin-space/candidats/edit/:id` | CandidatsFormComponent | AdminLayout |

---

## 🧭 Navigation dans la Navbar

### Partie Publique
```
[Logo] Gestion Sessions Formation
[Icône Maison] Accueil → /
[Icône Livre] Formations → /formations
[Icône Catégorie] Catégories → /categories
[Icône Admin] Administration → /admin-space
```

### Sidebar Admin
```
[Logo Admin] Administration
[Icône Dashboard] Tableau de bord → /admin-space
[Icône École] Formations → /admin-space/formations
[Icône Personne] Formateurs → /admin-space/formateurs
[Icône Événement] Sessions → /admin-space/sessions
[Icône Groupe] Candidats → /admin-space/candidats
[Divider]
[Icône Maison] Retour au site public → /
```

---

**Navigation complète et intuitive ! 🧭**
