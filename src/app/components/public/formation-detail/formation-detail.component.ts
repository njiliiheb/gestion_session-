import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StorageService } from '../../../services/storage.service';
import { Formation } from '../../../models/formation.model';
import { Session } from '../../../models/session.model';
import { Formateur } from '../../../models/formateur.model';
import { InscriptionDialogComponent } from '../inscription-dialog/inscription-dialog.component';

@Component({
  selector: 'app-formation-detail',
  templateUrl: './formation-detail.component.html',
  styleUrls: ['./formation-detail.component.scss']
})
export class FormationDetailComponent implements OnInit {
  formation: Formation | undefined;
  sessions: Session[] = [];
  formateurs: Formateur[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private storageService: StorageService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadFormation(id);
    }
  }

  loadFormation(id: string): void {
    this.formation = this.storageService.getFormationById(id);
    if (this.formation) {
      this.sessions = this.storageService.getSessionsByFormation(id);
      this.formateurs = this.storageService.getFormateurs();
    }
  }

  goBack(): void {
    this.router.navigate(['/formations']);
  }

  getNiveauColor(niveau: string): 'primary' | 'accent' | 'warn' {
    switch (niveau.toLowerCase()) {
      case 'débutant':
        return 'primary';
      case 'intermédiaire':
        return 'accent';
      case 'avancé':
        return 'warn';
      default:
        return 'primary';
    }
  }

  isSessionFull(session: Session): boolean {
    return session.candidatsInscrits.length >= session.maxInscrits;
  }

  getFormateursNames(formateurIds: string[]): string {
    const names = formateurIds
      .map(id => {
        const formateur = this.formateurs.find(f => f.id === id);
        return formateur ? `${formateur.prenom} ${formateur.nom}` : 'Inconnu';
      });
    return names.join(', ');
  }

  openInscriptionDialog(session: Session): void {
    const dialogRef = this.dialog.open(InscriptionDialogComponent, {
      width: '500px',
      data: { session, formation: this.formation }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const success = this.storageService.inscrireCandidat(
          session.id,
          result.nom,
          result.prenom,
          result.email
        );

        if (success) {
          this.snackBar.open('Inscription réussie !', 'Fermer', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          // Recharger les sessions pour mettre à jour l'affichage
          if (this.formation) {
            this.sessions = this.storageService.getSessionsByFormation(this.formation.id);
          }
        } else {
          this.snackBar.open('Erreur : session complète', 'Fermer', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
        }
      }
    });
  }
}
