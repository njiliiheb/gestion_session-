import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Public components
import { HomeComponent } from './components/public/home/home.component';
import { FormationsListComponent as PublicFormationsListComponent } from './components/public/formations-list/formations-list.component';
import { FormationDetailComponent } from './components/public/formation-detail/formation-detail.component';
import { CategoriesComponent } from './components/public/categories/categories.component';

// Admin components
import { AdminLayoutComponent } from './components/admin/admin-layout/admin-layout.component';
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { FormationsListComponent as AdminFormationsListComponent } from './components/admin/formations-list/formations-list.component';
import { FormationsFormComponent } from './components/admin/formations-form/formations-form.component';
import { FormateursListComponent } from './components/admin/formateurs-list/formateurs-list.component';
import { FormateursFormComponent } from './components/admin/formateurs-form/formateurs-form.component';
import { SessionsListComponent } from './components/admin/sessions-list/sessions-list.component';
import { SessionsFormComponent } from './components/admin/sessions-form/sessions-form.component';
import { CandidatsListComponent } from './components/admin/candidats-list/candidats-list.component';
import { CandidatsFormComponent } from './components/admin/candidats-form/candidats-form.component';

const routes: Routes = [
  // Public routes
  { path: '', component: HomeComponent },
  { path: 'formations', component: PublicFormationsListComponent },
  { path: 'formation/:id', component: FormationDetailComponent },
  { path: 'categories', component: CategoriesComponent },
  
  // Admin routes
  {
    path: 'admin-space',
    component: AdminLayoutComponent,
    children: [
      { path: '', component: DashboardComponent },
      { path: 'formations', component: AdminFormationsListComponent },
      { path: 'formations/new', component: FormationsFormComponent },
      { path: 'formations/edit/:id', component: FormationsFormComponent },
      { path: 'formateurs', component: FormateursListComponent },
      { path: 'formateurs/new', component: FormateursFormComponent },
      { path: 'formateurs/edit/:id', component: FormateursFormComponent },
      { path: 'sessions', component: SessionsListComponent },
      { path: 'sessions/new', component: SessionsFormComponent },
      { path: 'sessions/edit/:id', component: SessionsFormComponent },
      { path: 'candidats', component: CandidatsListComponent },
      { path: 'candidats/new', component: CandidatsFormComponent },
      { path: 'candidats/edit/:id', component: CandidatsFormComponent }
    ]
  },
  
  // Redirect unknown routes to home
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
