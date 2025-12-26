import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from '../../../services/storage.service';
import { Formation } from '../../../models/formation.model';
import { Session } from '../../../models/session.model';
import { Formateur } from '../../../models/formateur.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  formations: Formation[] = [];
  sessions: Session[] = [];
  formateurs: Formateur[] = [];
  categories: string[] = [];
  searchKeyword: string = '';

  constructor(
    private storageService: StorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.formations = this.storageService.getFormations();
    this.sessions = this.storageService.getSessions();
    this.formateurs = this.storageService.getFormateurs();
    this.categories = this.storageService.getAllCategories();
  }

  search(): void {
    if (this.searchKeyword.trim()) {
      this.router.navigate(['/formations'], { 
        queryParams: { search: this.searchKeyword } 
      });
    }
  }

  goToFormation(id: string): void {
    this.router.navigate(['/formation', id]);
  }
}
