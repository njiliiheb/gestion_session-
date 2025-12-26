# 🚀 Guide de Démarrage Rapide - Gestion des Sessions de Formation

## ⚡ Démarrage en 3 étapes

### Étape 1 : Installer Angular CLI (si pas déjà installé)
```bash
npm install -g @angular/cli
```

### Étape 2 : Installer les dépendances
```bash
cd gestion-session-2026
npm install
```

### Étape 3 : Lancer l'application
```bash
npm start
```

✅ Ouvrez votre navigateur sur **http://localhost:4200**

---

## 🌐 Navigation dans l'Application

### Partie Publique
1. **Page d'accueil** : Vue d'ensemble et recherche
2. **Formations** : Parcourir toutes les formations
3. **Catégories** : Filtrer par catégorie
4. **Détails** : Voir une formation et ses sessions
5. **Inscription** : S'inscrire à une session (max 15 participants)

### Espace Admin
1. Accédez à **http://localhost:4200/admin-space**
2. Utilisez la sidebar pour naviguer
3. Gérez les formations, formateurs, sessions et candidats

---

## 📝 Tester l'Application

### Tester l'inscription à une session
1. Allez sur la page d'accueil
2. Cliquez sur "Voir détails" d'une formation
3. Cliquez sur "S'inscrire" pour une session
4. Remplissez le formulaire (nom, prénom, email)
5. Validez

### Créer une nouvelle formation (Admin)
1. Allez sur `/admin-space/formations`
2. Cliquez sur "Nouvelle formation"
3. Remplissez le formulaire
4. Sauvegardez

### Créer une session (Admin)
1. Allez sur `/admin-space/sessions`
2. Cliquez sur "Nouvelle session"
3. Sélectionnez une formation et un/des formateur(s)
4. Définissez les dates
5. Sauvegardez

---

## 💡 Astuces

### Réinitialiser les données
Ouvrez la console du navigateur (F12) et tapez :
```javascript
localStorage.clear()
```
Puis rechargez la page. Les données par défaut seront recréées.

### Voir les données stockées
1. Ouvrez les DevTools (F12)
2. Allez dans l'onglet "Application"
3. Cliquez sur "Local Storage"
4. Sélectionnez votre domaine
5. Vous verrez : formateurs, formations, sessions, candidats

### Modifier le nombre maximum d'inscrits
Dans `src/app/services/storage.service.ts`, ligne 230, changez :
```typescript
session.maxInscrits = 15; // Changez cette valeur
```

---

## 🛠️ Commandes Utiles

```bash
# Démarrer en mode développement
npm start

# Builder pour la production
npm run build

# Générer un nouveau composant
ng generate component components/mon-composant

# Générer un nouveau service
ng generate service services/mon-service

# Linter le code
ng lint

# Formater le code (si Prettier installé)
npx prettier --write "src/**/*.{ts,html,scss}"
```

---

## 🎨 Personnalisation Rapide

### Changer les couleurs du thème
Éditez `src/styles.scss` :
```scss
// Remplacez le gradient principal
background: linear-gradient(135deg, #VOTRE_COULEUR1 0%, #VOTRE_COULEUR2 100%);
```

### Ajouter des données d'exemple
Éditez `src/app/services/storage.service.ts`, méthode `initializeData()`.

---

## 🐛 Problèmes Courants

### Erreur : "ng: command not found"
➡️ Installez Angular CLI : `npm install -g @angular/cli`

### Erreur : Port 4200 déjà utilisé
➡️ Utilisez un autre port : `ng serve --port 4300`

### Erreur de version Node.js
➡️ Votre version de Node.js doit être 20.19+ ou 22.12+
➡️ Téléchargez la dernière version LTS sur nodejs.org

### Les styles Material ne s'appliquent pas
➡️ Vérifiez que `@angular/material/prebuilt-themes/indigo-pink.css` est importé dans `src/styles.scss`

---

## 📱 Test sur Mobile

L'application est responsive. Pour tester :

1. Lancez l'application : `ng serve`
2. Trouvez votre IP locale : `ipconfig` (Windows) ou `ifconfig` (Mac/Linux)
3. Sur votre mobile, accédez à : `http://VOTRE_IP:4200`

---

## 📚 Documentation Angular

- [Angular Docs](https://angular.io/docs)
- [Angular Material](https://material.angular.io/)
- [Angular CLI](https://angular.io/cli)

---

## ✅ Checklist de Vérification

- [ ] Node.js installé (20.19+ ou 22.12+)
- [ ] Angular CLI installé globalement
- [ ] Dépendances installées (`npm install`)
- [ ] Application démarrée (`npm start`)
- [ ] Page d'accueil accessible
- [ ] Inscription à une session fonctionne
- [ ] Espace admin accessible sur `/admin-space`
- [ ] CRUD formations fonctionne
- [ ] Données persistées dans LocalStorage

---

Bon développement ! 🎉
