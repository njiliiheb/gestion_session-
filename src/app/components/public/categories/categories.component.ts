import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from '../../../services/storage.service';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent implements OnInit {
  categories: string[] = [];

  constructor(
    private storageService: StorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categories = this.storageService.getAllCategories();
  }

  getFormationsCount(category: string): number {
    return this.storageService.getFormationsByCategory(category).length;
  }

  goToCategory(category: string): void {
    this.router.navigate(['/formations'], { 
      queryParams: { search: category } 
    });
  }

  getCategoryIcon(category: string): string {
    const iconMap: { [key: string]: string } = {
      'Cloud Computing': 'cloud',
      'DevOps': 'settings_suggest',
      'Intelligence Artificielle': 'psychology',
      'Data Science': 'analytics',
      'Cybersécurité': 'security',
      'Réseau': 'lan',
      'Développement Web': 'web',
      'Full Stack': 'layers',
      'Backend': 'dns',
      'Frontend': 'brush',
      'Architecture Logicielle': 'account_tree',
      'Programmation': 'code',
      'Base de données': 'storage',
      'Mobile': 'smartphone'
    };
    return iconMap[category] || 'category';
  }

  getCategoryClass(category: string): string {
    const classMap: { [key: string]: string } = {
      'Cloud Computing': 'cloud',
      'DevOps': 'devops',
      'Intelligence Artificielle': 'ai',
      'Data Science': 'data',
      'Cybersécurité': 'security',
      'Réseau': 'security',
      'Développement Web': 'web',
      'Full Stack': 'web',
      'Backend': 'backend',
      'Frontend': 'web',
      'Architecture Logicielle': 'backend',
      'Programmation': 'data',
      'Base de données': 'backend',
      'Mobile': 'web'
    };
    return classMap[category] || 'default';
  }
}
