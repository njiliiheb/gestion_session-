import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { StorageService } from '../../../services/storage.service';
import { Formation } from '../../../models/formation.model';

@Component({
  selector: 'app-formations-list',
  templateUrl: './formations-list.component.html',
  styleUrls: ['./formations-list.component.scss']
})
export class FormationsListComponent implements OnInit {
  formations: Formation[] = [];
  filteredFormations: Formation[] = [];
  searchKeyword: string = '';

  constructor(
    private storageService: StorageService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadFormations();
    
    // Récupérer le paramètre de recherche depuis l'URL si présent
    this.route.queryParams.subscribe(params => {
      if (params['search']) {
        this.searchKeyword = params['search'];
        this.filterFormations();
      }
    });
  }

  loadFormations(): void {
    this.formations = this.storageService.getFormations();
    this.filteredFormations = [...this.formations];
  }

  filterFormations(): void {
    if (!this.searchKeyword.trim()) {
      this.filteredFormations = [...this.formations];
    } else {
      this.filteredFormations = this.storageService.searchFormations(this.searchKeyword);
    }
  }

  goToDetail(id: string): void {
    this.router.navigate(['/formation', id]);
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
