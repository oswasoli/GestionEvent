import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { EventListComponent } from './event-list/event-list.component';
import { FormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AddEventComponent } from './add-event/add-event.component';
import { AffecterPersonnelComponent } from './affecter-personnel/affecter-personnel.component';
import { EventDetailComponent } from './event-detail/event-detail.component';
import { EventCardComponent } from './event-card/event-card.component';

const routes: Routes = [
  { path: '', component: EventListComponent },
  { path: 'add', component: AddEventComponent } ,
  { path: 'listEvent', component: EventListComponent },
{ path: 'affecter-personnel/:id', component: AffecterPersonnelComponent },
{ path: 'edit/:id', component: AddEventComponent },
{ path: 'evenements/:id', component: EventDetailComponent }  
];

@NgModule({
  declarations: [EventListComponent,
    AddEventComponent,
    AffecterPersonnelComponent,
    EventDetailComponent,
    EventCardComponent,

  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule ,
    HttpClientModule,
    ɵInternalFormsSharedModule
  ]
})
export class EventsModule { }
