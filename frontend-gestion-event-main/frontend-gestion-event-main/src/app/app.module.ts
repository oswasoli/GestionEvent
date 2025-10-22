import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AddEventComponent } from './events/add-event/add-event.component';
import { HomeComponent } from './participant/home/home.component';
import { ConnexionComponent } from './authentification/connexion/connexion.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { InscriptionComponent } from './authentification/inscription/inscription.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { PersonnelComponent } from './admin/personnel/personnel.component';
import { DemandeInscriptionComponent } from './admin/demande-inscription/demande-inscription.component';
import { PersonnelDashboardComponent } from './personnel-dashboard/personnel-dashboard.component';

import { TokenInterceptor } from './services/token.interceptor';
import { ToastrModule } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { EventDetailParticipantComponent } from './participant/event-detail-participant/event-detail-participant.component';
import { AdminModule } from './admin/admin.module';
import { RouterModule } from '@angular/router';
import { DisponibiliteCompetenceFormComponent } from './personnel-dashboard/disponibilite-competence-form/disponibilite-competence-form.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ConnexionComponent,
    NavbarComponent,
    FooterComponent,
    InscriptionComponent,
    AdminDashboardComponent,
    PersonnelComponent,
    DemandeInscriptionComponent,
    PersonnelDashboardComponent,
    EventDetailParticipantComponent,
    DisponibiliteCompetenceFormComponent,
    
    
  ],
  imports: [
    CommonModule,
    BrowserModule,
    AdminModule,
    BrowserAnimationsModule,
    RouterModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule ,
    
    ToastrModule.forRoot({
      timeOut: 2000, // en millisecondes (2 secondes)
      closeButton: true,
      progressBar: true
    })
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
