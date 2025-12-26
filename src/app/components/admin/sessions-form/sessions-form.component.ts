import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StorageService } from '../../../services/storage.service';
import { Session, InscriptionCandidat } from '../../../models/session.model';
import { Formation } from '../../../models/formation.model';
import { Formateur } from '../../../models/formateur.model';

@Component({
  selector: 'app-sessions-form',
  templateUrl: './sessions-form.component.html',
  styleUrls: ['./sessions-form.component.scss']
})
export class SessionsFormComponent implements OnInit {
  sessionForm!: FormGroup;
  isEditMode = false;
  sessionId: string | null = null;
  formations: Formation[] = [];
  formateurs: Formateur[] = [];
  candidatsInscrits: InscriptionCandidat[] = [];

  constructor(
    private fb: FormBuilder,
    private storageService: StorageService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadData();
    this.initForm();
    this.sessionId = this.route.snapshot.paramMap.get('id');
    
    if (this.sessionId) {
      this.isEditMode = true;
      this.loadSession(this.sessionId);
    }
  }

  loadData(): void {
    this.formations = this.storageService.getFormations();
    this.formateurs = this.storageService.getFormateurs();
  }

  initForm(): void {
    this.sessionForm = this.fb.group({
      formationId: ['', Validators.required],
      formateurIds: [[], Validators.required],
      dateDebut: ['', Validators.required],
      dateFin: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  loadSession(id: string): void {
    const session = this.storageService.getSessionById(id);
    if (session) {
      this.candidatsInscrits = session.candidatsInscrits;
      this.sessionForm.patchValue({
        formationId: session.formationId,
        formateurIds: session.formateurIds,
        dateDebut: session.dateDebut,
        dateFin: session.dateFin,
        description: session.description
      });
    }
  }

  onSubmit(): void {
    if (this.sessionForm.valid) {
      const sessionData: Session = {
        ...this.sessionForm.value,
        id: this.sessionId || '',
        maxInscrits: 15,
        candidatsInscrits: this.candidatsInscrits
      };

      if (this.isEditMode && this.sessionId) {
        sessionData.id = this.sessionId;
        this.storageService.updateSession(sessionData);
        this.snackBar.open('Session mise à jour avec succès', 'Fermer', { duration: 3000 });
      } else {
        this.storageService.addSession(sessionData);
        this.snackBar.open('Session créée avec succès', 'Fermer', { duration: 3000 });
      }

      this.goBack();
    }
  }

  goBack(): void {
    this.router.navigate(['/admin-space/sessions']);
  }
}
