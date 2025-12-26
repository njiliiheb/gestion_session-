# 🚀 DÉMARRER L'APPLICATION EN 2 MINUTES

## Méthode 1 : Script Automatique (Recommandé)

### Windows PowerShell

1. Ouvrez PowerShell dans ce dossier
2. Exécutez :
```powershell
.\install.ps1
```
3. Une fois terminé, lancez :
```powershell
npm start
```

---

## Méthode 2 : Commandes Manuelles

### Étape 1 : Vérifier Node.js

```bash
node --version
```

**Important** : La version doit être **20.19+** ou **22.12+**

Si la version est trop ancienne, téléchargez Node.js LTS depuis :  
👉 **https://nodejs.org/**

---

### Étape 2 : Installer Angular CLI

```bash
npm install -g @angular/cli
```

---

### Étape 3 : Installer les Dépendances

```bash
npm install
```

⏳ Cela prend 2-3 minutes...

---

### Étape 4 : Lancer l'Application

```bash
npm start
```

✅ **L'application démarre !**

---

## 🌐 Ouvrir l'Application

### Dans votre navigateur, allez sur :

**Partie Publique :**  
👉 **http://localhost:4200**

**Espace Administration :**  
👉 **http://localhost:4200/admin-space**

---

## 🎯 Que Faire Ensuite ?

### 1. Tester la Partie Publique
- Parcourez les formations
- Cliquez sur "Voir détails"
- Testez l'inscription à une session

### 2. Tester l'Administration
- Allez sur `/admin-space`
- Créez une nouvelle formation
- Créez un formateur
- Créez une session

---

## ❓ Problèmes ?

### Erreur "ng: command not found"
```bash
npm install -g @angular/cli
```

### Erreur de version Node.js
Téléchargez Node.js 20.x LTS :  
👉 **https://nodejs.org/**

### Port 4200 occupé
```bash
ng serve --port 4300
```

---

## 📚 Documentation

- **SUMMARY.md** : Vue d'ensemble complète
- **README.md** : Documentation détaillée
- **QUICKSTART.md** : Guide de démarrage
- **STRUCTURE.md** : Architecture du projet

---

## ✅ Checklist Rapide

- [ ] Node.js 20+ installé
- [ ] Angular CLI installé
- [ ] `npm install` exécuté
- [ ] `npm start` lancé
- [ ] Browser ouvert sur localhost:4200

---

## 🎉 C'est Tout !

**L'application est prête à l'emploi !**

Toutes les fonctionnalités sont implémentées :
- ✅ Partie publique
- ✅ Espace admin
- ✅ CRUD complet
- ✅ LocalStorage
- ✅ Formulaires validés
- ✅ Design moderne

**Bon développement ! 💻**
