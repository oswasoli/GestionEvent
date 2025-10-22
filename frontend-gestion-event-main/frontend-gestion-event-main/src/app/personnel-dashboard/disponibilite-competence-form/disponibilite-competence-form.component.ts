import { Component, Input, Output, EventEmitter } from '@angular/core';
import { PersonnelService } from '../../services/personnel.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-disponibilite-competence-form',
  templateUrl: './disponibilite-competence-form.component.html',
  styleUrls: ['./disponibilite-competence-form.component.css']
})
export class DisponibiliteCompetenceFormComponent {

  
  @Input() personnel: any;
  @Output() disponibiliteChange = new EventEmitter<void>();
  @Output() competenceChange = new EventEmitter<void>();

  newPersonnel = {
    disponibilites: [] as string[],
    competences: [] as string[]
  };

  submitted = false;
  submittedComp = false;

  constructor(private personnelService: PersonnelService) { }

  ngOnInit(): void {
    this.loadDisponibilitesEtCompetences();
  }

  loadDisponibilitesEtCompetences() {
    this.personnelService.getDisponibilites(this.personnel.id).subscribe(data => {
      this.newPersonnel.disponibilites = data;
    });

    this.personnelService.getCompetences(this.personnel.id).subscribe(data => {
      this.newPersonnel.competences = data;
    });
  }

  addDisponibilite(date: string) {
    if (date && !this.newPersonnel.disponibilites.includes(date)) {
      this.newPersonnel.disponibilites.push(date);
    }
  }

  removeDisponibilite(date: string) {
    this.newPersonnel.disponibilites = this.newPersonnel.disponibilites.filter(d => d !== date);
  }

  submitDisponibilite() {
    const personnelId = this.personnel._id || this.personnel.id;
    if (!personnelId) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'ID du personnel manquant.'
      });
      return;
    }

    if (this.newPersonnel.disponibilites.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Avertissement',
        text: 'Veuillez ajouter au moins une disponibilité.'
      });
      return;
    }

    this.personnelService.addDisponibilites(personnelId, this.newPersonnel.disponibilites)
      .subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Disponibilités ajoutées avec succès'
          });
          this.newPersonnel.disponibilites = []; // Nettoyer après ajout
          this.submitted = false; // Réinitialiser la soumission
          this.disponibiliteChange.emit(); // Notifier le parent
        },
        error: (err) => {
          console.error(err);
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Erreur lors de l\'ajout des disponibilités'
          });
        }
      });
  }

  addCompetence(competence: string) {
    if (competence && !this.newPersonnel.competences.includes(competence)) {
      this.newPersonnel.competences.push(competence);
    }
  }

  removeCompetence(competence: string) {
    this.newPersonnel.competences = this.newPersonnel.competences.filter(c => c !== competence);
  }

  submitCompetences() {
    const personnelId = this.personnel._id || this.personnel.id;
    if (!personnelId) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'ID du personnel manquant.'
      });
      return;
    }

    if (this.newPersonnel.competences.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Avertissement',
        text: 'Veuillez ajouter au moins une compétence.'
      });
      return;
    }

    this.personnelService.addCompetences(personnelId, this.newPersonnel.competences)
      .subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Compétences ajoutées avec succès'
          });
          this.newPersonnel.competences = []; // Nettoyer après ajout
          this.submittedComp = false; // Réinitialiser la soumission
          this.competenceChange.emit(); // Notifier le parent
        },
        error: (err) => {
          console.error(err);
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Erreur lors de l\'ajout des compétences'
          });
        }
      });
  }
  
}

