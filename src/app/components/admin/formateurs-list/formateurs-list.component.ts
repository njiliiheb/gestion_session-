import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StorageService } from '../../../services/storage.service';
import { Formateur } from '../../../models/formateur.model';

@Component({
  selector: 'app-formateurs-list',
  templateUrl: './formateurs-list.component.html',
  styleUrls: ['./formateurs-list.component.scss']
})
export class FormateursListComponent implements OnInit {
  formateurs: Formateur[] = [];
  displayedColumns: string[] = ['nom', 'email', 'telephone', 'specialites', 'actions'];

  constructor(
    private storageService: StorageService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadFormateurs();
  }

  loadFormateurs(): void {
    this.formateurs = this.storageService.getFormateurs();
  }

  deleteFormateur(formateur: Formateur): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le formateur "${formateur.prenom} ${formateur.nom}" ?`)) {
      this.storageService.deleteFormateur(formateur.id);
      this.loadFormateurs();
      this.snackBar.open('Formateur supprimé avec succès', 'Fermer', { duration: 3000 });
    }
  }
}
