import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StorageService } from '../../../services/storage.service';
import { Formation } from '../../../models/formation.model';

@Component({
  selector: 'app-formations-list',
  templateUrl: './formations-list.component.html',
  styleUrls: ['./formations-list.component.scss']
})
export class FormationsListComponent implements OnInit {
  formations: Formation[] = [];
  displayedColumns: string[] = ['titre', 'niveau', 'chargeHoraire', 'categories', 'actions'];

  constructor(
    private storageService: StorageService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadFormations();
  }

  loadFormations(): void {
    this.formations = this.storageService.getFormations();
  }

  deleteFormation(formation: Formation): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la formation "${formation.titre}" ?`)) {
      this.storageService.deleteFormation(formation.id);
      this.loadFormations();
      this.snackBar.open('Formation supprimée avec succès', 'Fermer', { duration: 3000 });
    }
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
}
