import { Component } from '@angular/core';
import { CategorieService } from 'src/app/services/categorie.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent {
  categories: any[] = [];
  newCategory: any = { nom: '' };

  constructor(private categorieService: CategorieService) { }

  ngOnInit(): void {
    this.loadCategories();  // Charger les catégories au démarrage du composant
  }

  loadCategories(): void {
    this.categorieService.getAllCategories().subscribe(
      (data) => {
        this.categories = data;
      },
      (error) => {
        console.error('Erreur de chargement des catégories', error);
      }
    );
  }



    errorMessage: string = ''; // message d'erreur
    addCategorie() {
      const exists = this.categories.some(c =>
        c.nom.trim().toLowerCase() === this.newCategory.nom.trim().toLowerCase()
      );
    
      if (exists) {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Cette catégorie existe déjà.'
        });
        return;
      }
    
      // Appeler le backend via le service
      this.categorieService.addCategory(this.newCategory).subscribe({
        next: (addedCategory) => {
          this.categories.push(addedCategory); // ajouter ce que le backend retourne
          this.newCategory.nom = ''; // réinitialiser le champ
          Swal.fire({
            icon: 'success',
            title: 'Ajoutée',
            text: 'Catégorie ajoutée avec succès.',
            timer: 2000,
            showConfirmButton: false
          });
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout de la catégorie', error);
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Échec de l\'ajout de la catégorie.'
          });
        }
      });
    }
    


  editedCategory: any = null;

  editCategorie(category: any): void {
    // Crée une copie de l'objet pour éviter de modifier directement l'original
    this.editedCategory = { ...category };
  }

  saveCategorie(): void {
    this.categorieService.updateCategory(this.editedCategory.id, this.editedCategory).subscribe({
      next: (updated) => {
        const index = this.categories.findIndex(c => c.id === updated.id);
        if (index !== -1) {
          this.categories[index] = updated;
        }
        this.editedCategory = null;
  
        // ✅ SweetAlert à succès
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'La catégorie a été modifiée avec succès.',
          timer: 2000,
          showConfirmButton: false
        });
      },
      error: (err) => {
        console.error('Erreur lors de la mise à jour :', err);
  
      
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Échec de la mise à jour de la catégorie.',
        });
      }
    });
  }
  cancelEdit(): void {
    this.editedCategory = null;
  }
  

  deleteCategorie(id: string): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Cette action est irréversible !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.categorieService.deleteCategory(id).subscribe({
          next: () => {
            this.categories = this.categories.filter(category => category.id !== id);
            Swal.fire({
              icon: 'success',
              title: 'Supprimée',
              text: 'La catégorie a été supprimée avec succès.',
              timer: 2000,
              showConfirmButton: false
            });
          },
          error: (error) => {
            console.error('Erreur lors de la suppression de la catégorie', error);
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Une erreur s\'est produite lors de la suppression.'
            });
          }
        });
      }
    });
  }
}  
