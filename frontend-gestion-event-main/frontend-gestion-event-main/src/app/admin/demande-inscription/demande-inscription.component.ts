import { Component } from '@angular/core';
import { Participant } from 'src/app/models/participant.model';
import { ParticipantService } from 'src/app/services/participant.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-demande-inscription',
  templateUrl: './demande-inscription.component.html',
  styleUrls: ['./demande-inscription.component.css']
})
export class DemandeInscriptionComponent {

  participants: Participant[] = [];
  selected!: Participant;
  isModalOpen = false;

  constructor(private participantService: ParticipantService) {}

  ngOnInit(): void {
    this.loadParticipants();
  }

  loadParticipants(): void {
    this.participantService.getAll().subscribe(data => {
      this.participants = data;
    });
  }

  viewDetails(participant: Participant): void {
    this.selected = participant;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }



  acceptParticipant(participant: Participant): void {
    console.log('Participant reçu :', participant);
    console.log('ID du participant :', participant._id); 
    

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Accepter ${participant.prenom} ${participant.nom} ?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Accepter',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        
        participant.statut = 'Acceptée';
      
        this.participantService.updateStatus(participant.id, 'Acceptée').subscribe({
          next: () => {
            Swal.fire('Participant accepté', '', 'success');  
            console.log('Participant accepté');
          },
         /* error: err => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de l’acceptation.', 'error');  // Alerte d'erreur
            console.error('Erreur lors de l’acceptation', err);
          }*/
        });
      }
    });
  }
  
  rejectParticipant(participant: any): void {
    // Affichage d'une alerte de confirmation
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Voulez-vous refuser et supprimer ${participant.prenom} ${participant.nom} ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, refuser',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        // Si l'utilisateur confirme le refus
        this.participantService.deleteParticipant(participant.id).subscribe({
          next: () => {
            this.participants = this.participants.filter(p => p.id !== participant.id);
            Swal.fire('Participant refusé', '', 'success');  // Alerte de succès
          },
          error: (err) => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression du participant.', 'error');  // Alerte d'erreur
            console.error('Erreur lors de la suppression du participant :', err);
          }
        });
      }
    });
  }
  

 /*
  acceptParticipant(participant: Participant): void {
    console.log('Participant reçu :', participant);
    console.log('ID du participant :', participant._id); // Vérifier que l'ID est valide
 // Ajoute ceci
  
    participant.statut = 'Acceptée';
    
    this.participantService.updateStatus(participant.id, 'Acceptée').subscribe({

      next: () => console.log('Participant accepté'),
      error: err => console.error('Erreur lors de l’acceptation', err)
    });
  }
  
  
rejectParticipant(participant: any): void {
  if (confirm(`Êtes-vous sûr de vouloir refuser et supprimer ${participant.prenom} ${participant.nom} ?`)) {
    this.participantService.deleteParticipant(participant.id).subscribe({
      next: () => {
        this.participants = this.participants.filter(p => p.id !== participant.id);
      },
      error: (err) => {
        console.error('Erreur lors de la suppression du participant :', err);
        alert('Une erreur est survenue lors de la suppression.');
      }
    });
  }
  
  */

}

