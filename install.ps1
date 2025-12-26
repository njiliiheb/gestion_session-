# Script d'installation automatique - Gestion Sessions Formation

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  INSTALLATION - GESTION SESSIONS" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier Node.js
Write-Host "[1/4] Vérification de Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js installé : $nodeVersion" -ForegroundColor Green
    
    # Extraire le numéro de version majeure
    $versionNumber = [int]($nodeVersion -replace 'v(\d+)\..*', '$1')
    
    if ($versionNumber -lt 20) {
        Write-Host "✗ ERREUR : Version Node.js trop ancienne" -ForegroundColor Red
        Write-Host "  Version actuelle : $nodeVersion" -ForegroundColor Red
        Write-Host "  Version requise : 20.19+ ou 22.12+" -ForegroundColor Red
        Write-Host ""
        Write-Host "Téléchargez Node.js LTS depuis : https://nodejs.org/" -ForegroundColor Yellow
        exit 1
    }
} catch {
    Write-Host "✗ Node.js n'est pas installé" -ForegroundColor Red
    Write-Host "  Téléchargez-le depuis : https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Vérifier Angular CLI
Write-Host "[2/4] Vérification d'Angular CLI..." -ForegroundColor Yellow
try {
    ng version --version | Out-Null
    Write-Host "✓ Angular CLI installé" -ForegroundColor Green
} catch {
    Write-Host "✗ Angular CLI non installé" -ForegroundColor Red
    Write-Host "  Installation d'Angular CLI..." -ForegroundColor Yellow
    npm install -g @angular/cli
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Angular CLI installé avec succès" -ForegroundColor Green
    } else {
        Write-Host "✗ Erreur lors de l'installation d'Angular CLI" -ForegroundColor Red
        exit 1
    }
}

Write-Host ""

# Installer les dépendances
Write-Host "[3/4] Installation des dépendances..." -ForegroundColor Yellow
Write-Host "  Cela peut prendre quelques minutes..." -ForegroundColor Gray
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Dépendances installées avec succès" -ForegroundColor Green
} else {
    Write-Host "✗ Erreur lors de l'installation des dépendances" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Résumé
Write-Host "[4/4] Installation terminée !" -ForegroundColor Green
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  PRÊT À DÉMARRER" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Pour lancer l'application :" -ForegroundColor Yellow
Write-Host "  npm start" -ForegroundColor White
Write-Host ""
Write-Host "Puis ouvrez votre navigateur sur :" -ForegroundColor Yellow
Write-Host "  http://localhost:4200" -ForegroundColor White
Write-Host ""
Write-Host "Espace administration :" -ForegroundColor Yellow
Write-Host "  http://localhost:4200/admin-space" -ForegroundColor White
Write-Host ""
Write-Host "Documentation :" -ForegroundColor Yellow
Write-Host "  - README.md : Documentation complète" -ForegroundColor White
Write-Host "  - QUICKSTART.md : Guide rapide" -ForegroundColor White
Write-Host "  - SUMMARY.md : Résumé du projet" -ForegroundColor White
Write-Host ""
Write-Host "Bon développement ! 🚀" -ForegroundColor Green
Write-Host ""
