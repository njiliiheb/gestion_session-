import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Angular Material Modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatTableModule } from '@angular/material/table';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Public components
import { NavbarComponent } from './components/public/navbar/navbar.component';
import { HomeComponent } from './components/public/home/home.component';
import { FormationsListComponent as PublicFormationsListComponent } from './components/public/formations-list/formations-list.component';
import { FormationDetailComponent } from './components/public/formation-detail/formation-detail.component';
import { CategoriesComponent } from './components/public/categories/categories.component';
import { InscriptionDialogComponent } from './components/public/inscription-dialog/inscription-dialog.component';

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

// Services
import { StorageService } from './services/storage.service';

@NgModule({
  declarations: [
    AppComponent,
    // Public components
    NavbarComponent,
    HomeComponent,
    PublicFormationsListComponent,
    FormationDetailComponent,
    CategoriesComponent,
    InscriptionDialogComponent,
    // Admin components
    AdminLayoutComponent,
    DashboardComponent,
    AdminFormationsListComponent,
    FormationsFormComponent,
    FormateursListComponent,
    FormateursFormComponent,
    SessionsListComponent,
    SessionsFormComponent,
    CandidatsListComponent,
    CandidatsFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    // Angular Material
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatTableModule,
    MatDialogModule,
    MatSnackBarModule,
    MatSidenavModule,
    MatListModule,
    MatProgressSpinnerModule,
    MatDividerModule
  ],
  providers: [StorageService],
  bootstrap: [AppComponent]
})
export class AppModule { }
