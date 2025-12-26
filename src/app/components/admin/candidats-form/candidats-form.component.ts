import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StorageService } from '../../../services/storage.service';
import { Candidat } from '../../../models/candidat.model';

@Component({
  selector: 'app-candidats-form',
  templateUrl: './candidats-form.component.html',
  styleUrls: ['./candidats-form.component.scss']
})
export class CandidatsFormComponent implements OnInit {
  candidatForm!: FormGroup;
  isEditMode = false;
  candidatId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private storageService: StorageService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.candidatId = this.route.snapshot.paramMap.get('id');
    
    if (this.candidatId) {
      this.isEditMode = true;
      this.loadCandidat(this.candidatId);
    }
  }

  initForm(): void {
    this.candidatForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      cin: ['', Validators.required],
      photo: ['https://via.placeholder.com/150', Validators.required],
      motDePasse: ['', Validators.required]
    });
  }

  loadCandidat(id: string): void {
    const candidat = this.storageService.getCandidatById(id);
    if (candidat) {
      this.candidatForm.patchValue(candidat);
    }
  }

  onSubmit(): void {
    if (this.candidatForm.valid) {
      const candidatData: Candidat = {
        ...this.candidatForm.value,
        id: this.candidatId || ''
      };

      if (this.isEditMode && this.candidatId) {
        candidatData.id = this.candidatId;
        this.storageService.updateCandidat(candidatData);
        this.snackBar.open('Candidat mis à jour avec succès', 'Fermer', { duration: 3000 });
      } else {
        this.storageService.addCandidat(candidatData);
        this.snackBar.open('Candidat créé avec succès', 'Fermer', { duration: 3000 });
      }

      this.goBack();
    }
  }

  goBack(): void {
    this.router.navigate(['/admin-space/candidats']);
  }
}
