import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Evenement } from 'src/app/models/evenement.model';
import { CategorieService } from 'src/app/services/categorie.service';
import { EvenementService } from 'src/app/services/evenement.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.component.html',
  styleUrls: ['./add-event.component.css']
})
export class AddEventComponent {
  evenement: Evenement = {
    id: '',
    titre: '',
    lieu: '',
    date: '',
    description: '',
    nombreParticipantsMax: 0,
    besoins: [],
    imageUrl: '',
    prix: 0,
    affectations: undefined
  };

  categories: any[] = [];
  selectedCategorieId: string = '';
  selectedImage: File | null = null;
  imagePreview: any;
  isEditMode = false;

  constructor(
    private evenementService: EvenementService,
    private categorieService: CategorieService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCategories();

    const eventId = this.route.snapshot.params['id'];
    if (eventId) {
      this.isEditMode = true;
      this.loadEvent(eventId);
    }
  }

  loadEvent(id: string) {
    this.evenementService.getEvenementById(id).subscribe({
      next: (event) => {
        this.evenement = event;
        this.selectedCategorieId = event.categorie?.id || '';
        if (event.date) {
          this.evenement.date = new Date(event.date).toISOString().split('T')[0];
        }
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Erreur lors du chargement de l\'événement.',
          confirmButtonColor: '#d33'
        });
        this.router.navigate(['/admin-dashboard/events']);
      }
    });
  }

  loadCategories() {
    this.categorieService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Erreur lors du chargement des catégories.',
          confirmButtonColor: '#d33'
        });
        console.error(error);
      }
    });
  }

  ajouterBesoin() {
    this.evenement.besoins.push({
      rolePersonnelle: '',
      nombre: 1,
      affectations: undefined
    });
  }

  supprimerBesoin(index: number) {
    this.evenement.besoins.splice(index, 1);
  }

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedImage = file;

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreview = e.target.result;
        this.evenement.imageUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (!this.selectedCategorieId) {
      Swal.fire({
        icon: 'warning',
        title: 'Attention',
        text: 'Veuillez sélectionner une catégorie.',
        confirmButtonColor: '#f0ad4e'
      });
      return;
    }

    this.evenement.categorie = { id: this.selectedCategorieId };

    if (this.isEditMode) {
      this.updateEvent();
    } else {
      this.createEvent();
    }
  }

  createEvent() {
    this.evenementService.createEvenement(this.evenement).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Événement créé avec succès.',
          confirmButtonColor: '#3085d6'
        }).then(() => {
          this.router.navigate(['/admin-dashboard/events']);
        });
      },
      error: (error) => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: error?.error?.message || 'Erreur lors de la création.',
          confirmButtonColor: '#d33'
        });
        console.error(error);
      }
    });
  }

  updateEvent() {
    if (!this.evenement.id) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'ID de l\'événement non disponible.',
        confirmButtonColor: '#d33'
      });
      return;
    }

    const updates: Partial<Evenement> = {
      titre: this.evenement.titre,
      lieu: this.evenement.lieu,
      date: this.evenement.date,
      description: this.evenement.description,
      nombreParticipantsMax: this.evenement.nombreParticipantsMax,
      typeInscription: this.evenement.typeInscription,
      imageUrl: this.evenement.imageUrl,
      prix: this.evenement.prix,
      besoins: this.evenement.besoins
    };

    this.evenementService.updateEvenement(this.evenement.id, updates).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Événement mis à jour avec succès.',
          confirmButtonColor: '#3085d6'
        }).then(() => {
          this.router.navigate(['/admin-dashboard/events']);
        });
      },
      error: (error) => {
        console.error('Erreur complète:', error);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: error?.error?.message || 'Erreur lors de la mise à jour.',
          confirmButtonColor: '#d33'
        });
      }
    });
  }
}