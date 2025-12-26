import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StorageService } from '../../../services/storage.service';
import { Candidat } from '../../../models/candidat.model';

@Component({
  selector: 'app-candidats-list',
  templateUrl: './candidats-list.component.html',
  styleUrls: ['./candidats-list.component.scss']
})
export class CandidatsListComponent implements OnInit {
  candidats: Candidat[] = [];
  displayedColumns: string[] = ['nom', 'email', 'cin', 'actions'];

  constructor(
    private storageService: StorageService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadCandidats();
  }

  loadCandidats(): void {
    this.candidats = this.storageService.getCandidats();
  }

  deleteCandidat(candidat: Candidat): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le candidat "${candidat.prenom} ${candidat.nom}" ?`)) {
      this.storageService.deleteCandidat(candidat.id);
      this.loadCandidats();
      this.snackBar.open('Candidat supprimé avec succès', 'Fermer', { duration: 3000 });
    }
  }
}
