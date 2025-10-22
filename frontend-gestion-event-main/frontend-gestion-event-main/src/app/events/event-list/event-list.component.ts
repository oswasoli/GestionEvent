import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Evenement, EvenementService } from 'src/app/services/evenement.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-event-list',
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.css']
})
export class EventListComponent implements OnInit {
  evenements: Evenement[] = [];
  searchTerm: string = '';
  
  constructor(
    private evenementService: EvenementService, 
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.evenementService.getAllEvenements().subscribe({
      next: (data) => {
        this.evenements = data;
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Erreur lors du chargement des événements.',
          confirmButtonColor: '#d33'
        });
      }
    });
  }

  filteredEvenements(): Evenement[] {
    if (!this.searchTerm.trim()) {
      return this.evenements;
    }
    return this.evenements.filter(evenement =>
      evenement.titre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      evenement.lieu.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  onAddEvent() {
    this.router.navigate(['/admin-dashboard/events/add']);
  }

  affecterPersonnel(evenementId: string | undefined) {
    if (evenementId) {
      this.router.navigate([`/admin-dashboard/events/affecter-personnel/${evenementId}`]);
    } else {
      Swal.fire({
        icon: 'warning',
        title: 'Avertissement',
        text: "L'événement n'a pas d'ID valide.",
        confirmButtonColor: '#f0ad4e'
      });
    }
  }

  supprimerEvenement(evenementId: string | undefined) {
    if (!evenementId) return;

    Swal.fire({
      title: 'Confirmation',
      text: 'Êtes-vous sûr de vouloir supprimer cet événement ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d'
    }).then((result) => {
      if (result.isConfirmed) {
        this.evenementService.deleteEvenement(evenementId).subscribe({
          next: () => {
            Swal.fire({
              icon: 'success',
              title: 'Supprimé',
              text: 'Événement supprimé avec succès.',
              confirmButtonColor: '#3085d6'
            });
            this.loadEvents();
          },
          error: (err) => {
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Erreur lors de la suppression.',
              confirmButtonColor: '#d33'
            });
            console.error(err);
          }
        });
      }
    });
  }

  editEvent(eventId: string | undefined): void {
    if (eventId) {
      this.router.navigate(['/admin-dashboard/events/edit', eventId]);
    } else {
      Swal.fire({
        icon: 'warning',
        title: 'Identifiant invalide',
        text: "L'identifiant de l'événement est invalide.",
        confirmButtonColor: '#f0ad4e'
      });
    }
  }

  VoirDetails(eventId: string | undefined): void {
    if (eventId) {
      this.router.navigate(['/admin-dashboard/events/evenements', eventId]);
    } else {
      Swal.fire({
        icon: 'warning',
        title: 'Identifiant invalide',
        text: "L'identifiant de l'événement est invalide.",
        confirmButtonColor: '#f0ad4e'
      });
    }
  }
}