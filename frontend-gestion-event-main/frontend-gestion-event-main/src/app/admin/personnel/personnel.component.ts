import { Component, OnInit } from '@angular/core';
import { PersonnelService } from 'src/app/services/personnel.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-personnel',
  templateUrl: './personnel.component.html',
  styleUrls: ['./personnel.component.css']
})
export class PersonnelComponent implements OnInit {
  showPassword: boolean = false;

  // Méthode pour basculer l'affichage
  togglePassword() {
    this.showPassword = !this.showPassword;
  }


  personnels: any[] = [];
  isModalOpen = false;
  isEditModalOpen = false; // Modal pour la modification
  imagePreview: string | ArrayBuffer | null = null;
  selectedPersonnel: any = null;


  newPersonnel = {
    nom: '',
    prenom: '',
    email: '',
    motDePasse: '',
    role: 'personnel', // Rôle par défaut
    //competences: [] as string[],
   // disponibilites: [] as string[],
    roleEvent: '',
    imageUrl: '' // Assure-toi que cette propriété est bien présente dans ton modèle
  };

  constructor(private personnelService: PersonnelService) { }

  ngOnInit(): void {
    this.loadPersonnels();
  }

  // Charger la liste des personnels depuis l'API
  loadPersonnels() {
    this.personnelService.getAllPersonnel().subscribe(
      (data) => {
        console.log('Données reçues:', data);
        this.personnels = data as any[];
      },
      (error) => {
        console.error('Erreur lors du chargement des personnels', error);
      }
    );
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.imagePreview = reader.result as string;  // Mettre à jour l'aperçu de l'image
        if (this.selectedPersonnel) {
          this.selectedPersonnel.imageUrl = reader.result as string;  // Mettre à jour l'image du personnel sélectionné (en base64)
        } else {
          this.newPersonnel.imageUrl = reader.result as string;  // Mettre à jour l'image dans le cas de l'ajout
        }
      };
      reader.readAsDataURL(file);
    }
  }


  // Ouvrir le formulaire pour ajouter un personnel
  openAddPersonnelForm() {
    this.isModalOpen = true;
  }

  // Fermer le formulaire et réinitialiser les champs
  closeAddPersonnelForm() {
    this.isModalOpen = false;
    this.resetNewPersonnel();
  }

  // Réinitialiser les données du nouveau personnel
  resetNewPersonnel() {
    this.newPersonnel = {
      nom: '',
      prenom: '',
      email: '',
      motDePasse: '',
      role: 'personnel',
      //competences: [],
      //disponibilites: [],
      roleEvent: '',
      imageUrl: ''
    };
  }

 
  // Soumettre le formulaire pour ajouter un nouveau personnel
  submitForm() {
    this.personnelService.addPersonnel(this.newPersonnel).subscribe(
      (response) => {
        console.log('Personnel ajouté avec succès', response);
        this.loadPersonnels(); // Recharger les personnels après l'ajout
        this.closeAddPersonnelForm(); // Fermer le formulaire

        // Afficher la popup de succès
        Swal.fire({
          title: 'Succès!',
          text: 'Le personnel a été ajouté avec succès.',
          icon: 'success',
          confirmButtonText: 'Ok',
          backdrop: true,
          position: 'center',
          customClass: {
            popup: 'animated bounceIn', // Animation personnalisée pour la popup
          }
        });
      },
      (error) => {
        console.error('Erreur lors de l\'ajout du personnel', error);
      }
    );
  }

  // Afficher les détails du personnel
  viewDetails(personnel: any) {
    console.log('Détails du personnel:', personnel);
  }




  openEditPersonnelForm(personnel: any) {
    this.selectedPersonnel = { ...personnel };  // Créer une copie de l'objet pour éviter les modifications directes
    this.imagePreview = personnel.imageUrl;  // Assurez-vous que l'URL de l'image est bien définie pour l'édition
    this.isEditModalOpen = true;
  }


  closeEditPersonnelForm() {
    this.isEditModalOpen = false;  // Fermer le modal
    this.selectedPersonnel = null;  // Réinitialiser les données
  }

  submitEditForm() {
    if (this.selectedPersonnel) {
      this.personnelService.updatePersonnel(this.selectedPersonnel.id, this.selectedPersonnel).subscribe(
        (response) => {
          console.log('Personnel modifié avec succès', response);
          this.loadPersonnels();  // Recharger les personnels après modification
          this.closeEditPersonnelForm();  // Fermer le modal

          // Afficher la popup de succès
          Swal.fire({
            title: 'Modifié!',
            text: 'Le personnel a été modifié avec succès.',
            icon: 'success',
            confirmButtonText: 'Ok',
            backdrop: true,
            position: 'center',
            customClass: {
              popup: 'animated fadeIn', // Animation personnalisée pour la popup
            }
          });
        },
        (error) => {
          console.error('Erreur lors de la modification du personnel', error);
        }
      );
    }
  }


  deletePersonnel(personnel: any) {
    Swal.fire({
      title: 'Confirmer la suppression',
      text: 'Êtes-vous sûr de vouloir supprimer ce personnel ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6', // Bleu
      cancelButtonColor: '#d33',     // Rouge
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
      backdrop: true,
      reverseButtons: true,
      position: 'center', // Popup au centre
    }).then((result) => {
      if (result.isConfirmed) {
        this.personnelService.deletePersonnel(personnel.id).subscribe(
          () => {
            Swal.fire(
              'Supprimé!',
              'Le personnel a été supprimé avec succès.',
              'success'
            );
            this.loadPersonnels(); // Recharger la liste
          },
          (error) => {
            Swal.fire(
              'Erreur!',
              'Une erreur est survenue lors de la suppression.',
              'error'
            );
            console.error('Erreur lors de la suppression du personnel', error);
          }
        );
      }
    });
  }


  personnelSelectionne: any = null; // Variable pour stocker les détails du personnel sélectionné
  isDetailsModalOpen = false; // Variable pour contrôler l'ouverture de la modal

  openDetailsPersonnelForm(personnel: any) {
    this.personnelSelectionne = personnel;
    this.isDetailsModalOpen = true;
  }
 
  // Méthode pour afficher les détails du personnel dans la modal
  afficherDetails(id: string) {
    this.personnelService.getUserById(id).subscribe({
      next: (data) => {
        console.log('Détails du personnel :', data);
        this.personnelSelectionne = data; // Stocker les détails du personnel
        this.isDetailsModalOpen = true;  // Ouvrir la modal
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des détails :', error);
      }
    });
  }

  // Méthode pour fermer la modal
  closeModal() {
    this.isDetailsModalOpen = false;
    this.personnelSelectionne = null; // Réinitialiser les détails du personnel
  }
}