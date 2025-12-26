import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatChipInputEvent } from '@angular/material/chips';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { StorageService } from '../../../services/storage.service';
import { Formateur } from '../../../models/formateur.model';

@Component({
  selector: 'app-formateurs-form',
  templateUrl: './formateurs-form.component.html',
  styleUrls: ['./formateurs-form.component.scss']
})
export class FormateursFormComponent implements OnInit {
  formateurForm!: FormGroup;
  isEditMode = false;
  formateurId: string | null = null;
  specialites: string[] = [];
  readonly separatorKeysCodes = [ENTER, COMMA] as const;

  constructor(
    private fb: FormBuilder,
    private storageService: StorageService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.formateurId = this.route.snapshot.paramMap.get('id');
    
    if (this.formateurId) {
      this.isEditMode = true;
      this.loadFormateur(this.formateurId);
    }
  }

  initForm(): void {
    this.formateurForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', Validators.required],
      cin: ['', Validators.required],
      photo: ['https://via.placeholder.com/150', Validators.required],
      cv: ['https://example.com/cv.pdf', Validators.required],
      specialites: [[]]
    });
  }

  loadFormateur(id: string): void {
    const formateur = this.storageService.getFormateurById(id);
    if (formateur) {
      this.specialites = formateur.specialites ? [...formateur.specialites] : [];
      this.formateurForm.patchValue({
        nom: formateur.nom,
        prenom: formateur.prenom,
        email: formateur.email,
        telephone: formateur.telephone,
        cin: formateur.cin,
        photo: formateur.photo,
        cv: formateur.cv
      });
      this.formateurForm.get('specialites')?.setValue(this.specialites);
    }
  }

  addSpecialite(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (value && !this.specialites.includes(value)) {
      this.specialites.push(value);
      this.formateurForm.get('specialites')?.setValue(this.specialites);
    }
    event.chipInput!.clear();
  }

  removeSpecialite(specialite: string): void {
    const index = this.specialites.indexOf(specialite);
    if (index >= 0) {
      this.specialites.splice(index, 1);
      this.formateurForm.get('specialites')?.setValue(this.specialites);
    }
  }

  onSubmit(): void {
    if (this.formateurForm.valid) {
      const formateurData: Formateur = {
        ...this.formateurForm.value,
        id: this.formateurId || '',
        specialites: this.specialites
      };

      if (this.isEditMode && this.formateurId) {
        formateurData.id = this.formateurId;
        this.storageService.updateFormateur(formateurData);
        this.snackBar.open('Formateur mis à jour avec succès', 'Fermer', { duration: 3000 });
      } else {
        this.storageService.addFormateur(formateurData);
        this.snackBar.open('Formateur créé avec succès', 'Fermer', { duration: 3000 });
      }

      this.goBack();
    }
  }

  goBack(): void {
    this.router.navigate(['/admin-space/formateurs']);
  }
}
