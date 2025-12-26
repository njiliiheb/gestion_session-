import { Component, OnInit } from '@angular/core';
import { StorageService } from '../../../services/storage.service';
import { Formation } from '../../../models/formation.model';
import { Session } from '../../../models/session.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  formationsCount: number = 0;
  formateursCount: number = 0;
  sessionsCount: number = 0;
  candidatsCount: number = 0;
  recentSessions: Session[] = [];
  formations: Formation[] = [];

  displayedColumns: string[] = ['formation', 'dates', 'inscrits'];

  constructor(private storageService: StorageService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.formationsCount = this.storageService.getFormations().length;
    this.formateursCount = this.storageService.getFormateurs().length;
    this.sessionsCount = this.storageService.getSessions().length;
    this.candidatsCount = this.storageService.getCandidats().length;
    this.formations = this.storageService.getFormations();
    this.recentSessions = this.storageService.getSessions().slice(0, 5);
  }

  getFormationTitle(formationId: string): string {
    const formation = this.formations.find(f => f.id === formationId);
    return formation ? formation.titre : 'Inconnue';
  }
}
