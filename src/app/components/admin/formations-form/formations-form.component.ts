import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatChipInputEvent } from '@angular/material/chips';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { StorageService } from '../../../services/storage.service';
import { Formation, NiveauFormation } from '../../../models/formation.model';

@Component({
  selector: 'app-formations-form',
  templateUrl: './formations-form.component.html',
  styleUrls: ['./formations-form.component.scss']
})
export class FormationsFormComponent implements OnInit {
  formationForm!: FormGroup;
  isEditMode = false;
  formationId: string | null = null;
  categories: string[] = [];
  motsCles: string[] = [];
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
    this.formationId = this.route.snapshot.paramMap.get('id');
    
    if (this.formationId) {
      this.isEditMode = true;
      this.loadFormation(this.formationId);
    }
  }

  initForm(): void {
    this.formationForm = this.fb.group({
      titre: ['', Validators.required],
      description: ['', Validators.required],
      chargeHoraire: [0, [Validators.required, Validators.min(1)]],
      programmePdf: ['', Validators.required],
      niveau: ['', Validators.required],
      categories: [[]],
      motsCles: [[]]
    });
  }

  loadFormation(id: string): void {
    const formation = this.storageService.getFormationById(id);
    if (formation) {
      this.categories = [...formation.categories];
      this.motsCles = [...formation.motsCles];
      this.formationForm.patchValue(formation);
    }
  }

  addCategory(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (value && !this.categories.includes(value)) {
      this.categories.push(value);
      this.formationForm.get('categories')?.setValue(this.categories);
    }
    event.chipInput!.clear();
  }

  removeCategory(category: string): void {
    const index = this.categories.indexOf(category);
    if (index >= 0) {
      this.categories.splice(index, 1);
      this.formationForm.get('categories')?.setValue(this.categories);
    }
  }

  addKeyword(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (value && !this.motsCles.includes(value)) {
      this.motsCles.push(value);
      this.formationForm.get('motsCles')?.setValue(this.motsCles);
    }
    event.chipInput!.clear();
  }

  removeKeyword(keyword: string): void {
    const index = this.motsCles.indexOf(keyword);
    if (index >= 0) {
      this.motsCles.splice(index, 1);
      this.formationForm.get('motsCles')?.setValue(this.motsCles);
    }
  }

  onSubmit(): void {
    if (this.formationForm.valid) {
      const formationData: Formation = {
        ...this.formationForm.value,
        id: this.formationId || '',
        categories: this.categories,
        motsCles: this.motsCles
      };

      if (this.isEditMode && this.formationId) {
        formationData.id = this.formationId;
        this.storageService.updateFormation(formationData);
        this.snackBar.open('Formation mise à jour avec succès', 'Fermer', { duration: 3000 });
      } else {
        this.storageService.addFormation(formationData);
        this.snackBar.open('Formation créée avec succès', 'Fermer', { duration: 3000 });
      }

      this.goBack();
    }
  }

  goBack(): void {
    this.router.navigate(['/admin-space/formations']);
  }
}
