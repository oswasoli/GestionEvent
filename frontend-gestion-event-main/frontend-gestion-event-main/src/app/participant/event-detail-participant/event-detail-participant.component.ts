import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Evenement } from 'src/app/models/evenement.model';
import { EvenementService } from 'src/app/services/evenement.service';
declare var bootstrap: any;
@Component({
  selector: 'app-event-detail-participant',
  templateUrl: './event-detail-participant.component.html',
  styleUrls: ['./event-detail-participant.component.css']
})
export class EventDetailParticipantComponent {
  evenement!: Evenement;

  participant = {
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    role: "participant"
  };
  constructor(
    private route: ActivatedRoute,
    private evenementService: EvenementService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.evenementService.getEvenementById(id).subscribe({
        next: data => this.evenement = data,
        error: err => console.error('Erreur de chargement', err)
      });
    }
  }

  openModal(): void {
    const modal = new bootstrap.Modal(document.getElementById('registrationModal')!);
    modal.show();
  }

  submitForm(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
  
    this.evenementService.inscrireParticipant(id, this.participant).subscribe({
      next: (res) => {
        console.log('Inscription réussie !', res);
        alert('Inscription réussie !');
  
        const modal = bootstrap.Modal.getInstance(document.getElementById('registrationModal')!);
        modal?.hide();
  
        this.participant = { nom: '',prenom: '', email: '', telephone: '' ,role: "participant"};
      },
      error: (err) => {
        console.error('Erreur lors de l\'inscription', err);
        alert(err.error || 'Erreur inconnue lors de l\'inscription.');
      }
    });
  }
  
}