# Commandes pour créer l'application Angular

## 1. Créer le projet Angular
```bash
ng new gestion-sessions --routing --style=scss
cd gestion-sessions
```

## 2. Installer Angular Material
```bash
ng add @angular/material
```

## 3. Générer les modèles (créer manuellement dans src/app/models)
- formateur.model.ts
- formation.model.ts
- candidat.model.ts
- session.model.ts

## 4. Générer les services
```bash
ng generate service services/storage
```

## 5. Générer les composants publics
```bash
ng generate component components/public/home
ng generate component components/public/formations-list
ng generate component components/public/formation-detail
ng generate component components/public/categories
ng generate component components/public/navbar
```

## 6. Générer les composants admin
```bash
ng generate component components/admin/admin-layout
ng generate component components/admin/formateurs-list
ng generate component components/admin/formateurs-form
ng generate component components/admin/formations-list
ng generate component components/admin/formations-form
ng generate component components/admin/sessions-list
ng generate component components/admin/sessions-form
ng generate component components/admin/candidats-list
ng generate component components/admin/candidats-form
ng generate component components/admin/dashboard
```

## 7. Démarrer l'application
```bash
ng serve
```
Accédez à : http://localhost:4200
