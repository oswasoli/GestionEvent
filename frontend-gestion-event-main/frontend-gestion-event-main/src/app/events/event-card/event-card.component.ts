import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Evenement } from 'src/app/models/evenement.model';

@Component({
  selector: 'app-event-card',
  templateUrl: './event-card.component.html',
  styleUrls: ['./event-card.component.css']
})
export class EventCardComponent {
  @Input() evenement!: Evenement;
  @Output() supprimer = new EventEmitter<string>();
  @Output() modifier = new EventEmitter<string>();
  @Output() details = new EventEmitter<string>();
  @Output() affecter = new EventEmitter<string>();

  onDelete() {
    this.supprimer.emit(this.evenement.id);
  }

  onEdit() {
    this.modifier.emit(this.evenement.id);
  }

  onDetails() {
    this.details.emit(this.evenement.id);
  }

  onAffecter() {
    this.affecter.emit(this.evenement.id);
  }
}


