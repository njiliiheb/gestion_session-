import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StorageService } from '../../../services/storage.service';
import { Session } from '../../../models/session.model';
import { Formation } from '../../../models/formation.model';
import { Formateur } from '../../../models/formateur.model';

@Component({
  selector: 'app-sessions-list',
  templateUrl: './sessions-list.component.html',
  styleUrls: ['./sessions-list.component.scss']
})
export class SessionsListComponent implements OnInit {
  sessions: Session[] = [];
  formations: Formation[] = [];
  formateurs: Formateur[] = [];
  displayedColumns: string[] = ['formation', 'formateurs', 'dates', 'inscrits', 'actions'];

  constructor(
    private storageService: StorageService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.sessions = this.storageService.getSessions();
    this.formations = this.storageService.getFormations();
    this.formateurs = this.storageService.getFormateurs();
  }

  getFormationTitle(formationId: string): string {
    const formation = this.formations.find(f => f.id === formationId);
    return formation ? formation.titre : 'Inconnue';
  }

  getFormateursNames(formateurIds: string[]): string {
    const names = formateurIds.map(id => {
      const formateur = this.formateurs.find(f => f.id === id);
      return formateur ? `${formateur.prenom} ${formateur.nom}` : 'Inconnu';
    });
    return names.join(', ');
  }

  deleteSession(session: Session): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer cette session ?`)) {
      this.storageService.deleteSession(session.id);
      this.loadData();
      this.snackBar.open('Session supprimée avec succès', 'Fermer', { duration: 3000 });
    }
  }
}
