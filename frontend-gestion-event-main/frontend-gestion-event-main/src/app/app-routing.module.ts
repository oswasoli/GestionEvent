import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './participant/home/home.component';
import { EventListComponent } from './events/event-list/event-list.component';
import { AddEventComponent } from './events/add-event/add-event.component';
import { ConnexionComponent } from './authentification/connexion/connexion.component'; 
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { PersonnelComponent } from './admin/personnel/personnel.component';

import { DemandeInscriptionComponent } from './admin/demande-inscription/demande-inscription.component';
import { PersonnelDashboardComponent } from './personnel-dashboard/personnel-dashboard.component';
import { AffecterPersonnelComponent } from './events/affecter-personnel/affecter-personnel.component';
import { EventDetailComponent } from './events/event-detail/event-detail.component';
import { EventDetailParticipantComponent } from './participant/event-detail-participant/event-detail-participant.component';
import { CategorieService } from './services/categorie.service';
import { CategoriesComponent } from './admin/categories/categories.component';

const routes: Routes = [
  
    { path: '', component: HomeComponent },
 // { path: '**', redirectTo: 'event' },
  { path: 'event' , component: EventListComponent },
  { path: 'eventDetailPart/:id', component: EventDetailParticipantComponent },
  { path: 'connexion', component: ConnexionComponent },
  { 
    path: 'admin-dashboard', 
    component: AdminDashboardComponent,
    children: [
      { path: '', redirectTo: 'events', pathMatch: 'full' },
      { path: 'personnel', component: PersonnelComponent },
      { path: 'categories', component: CategoriesComponent },
      { path: 'demande_inscription', component: DemandeInscriptionComponent },

      { 
        path: 'events', 
        loadChildren: () => import('./events/events.module').then(m => m.EventsModule) 
      }
    ]
  },
   { path: 'personnel-dashboard', component: PersonnelDashboardComponent },
 
  { path: '**', redirectTo: '' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { 
 
}
