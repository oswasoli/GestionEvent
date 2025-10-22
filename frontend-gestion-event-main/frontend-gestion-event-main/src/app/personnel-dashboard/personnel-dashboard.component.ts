import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { PersonnelService } from '../services/personnel.service';

@Component({
  selector: 'app-personnel-dashboard',
  templateUrl: './personnel-dashboard.component.html',
  styleUrls: ['./personnel-dashboard.component.css']
})
export class PersonnelDashboardComponent implements OnInit {

  currentView = 'profile';
  disponibilite = {
    dateDebut: '',
    dateFin: ''
  };

  personnel: any = {
    nom: '',
    prenom: '',
    email: '',
    imageUrl:'',
    motDePasse:'',
    motDePasseActuel: '',
  nouveauMotDePasse: '',
  confirmerMotDePasse: '',
    competences: [],
    disponibilite: true,
    competence:true
  };

  affectations: any[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private personnelService: PersonnelService
  ) {}

  
    showProfile() {
      this.currentView = 'profile';
    }

    newPersonnel = {
      disponibilites: [] as string[],
      competences: [] as string[]
    };
    
  ngOnInit(): void {
    const userData = this.authService.getUserData();
    console.log('Données utilisateur dans le composant :', userData); 
  
    if (userData) {
      // Normalise l'image
      if (userData.image && !userData.imageUrl) {
        userData.imageUrl = userData.image;
      }
  
      this.personnel = { ...this.personnel, ...userData };
      console.log('ID du personnel :', this.personnel.id); 
      this.loadAffectations(this.personnel.id);
      this.affectations = this.affectations.filter(a => a.evenement != null);

     
    }
  }
  
 
  showDisponibilite() {
    this.currentView = 'disponibilite';
  
  }

  showAffectations() {
    this.currentView = 'affectations';
  }


  logout() {
    this.authService.logout();
    this.router.navigate(['/connexion']);
  }


  onDisponibiliteChange() {
    console.log('Disponibilités mises à jour');
  }
  
  onCompetenceChange() {
    console.log('Compétences mises à jour');
  }
  

  loadAffectations(personnelId: string): void {
    this.personnelService.getAffectationsByPersonnel(personnelId).subscribe({
      next: (data) => {
        this.affectations = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des affectations :', err);
      }
    });
  }



  previewImage: string | ArrayBuffer | null = null;
  oldPassword: string = '';
  newPassword: string = '';
  
  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewImage = reader.result;
        this.personnel.imageUrl = reader.result as string; // stocké pour l'envoi
      };
      reader.readAsDataURL(file);
    }
  }
  
      
      updateProfile() {
        const userId = this.personnel.id; // assure-toi que l'ID est bien récupéré
        this.personnelService.updatePersonnel(userId, this.personnel).subscribe({
          next: (response) => {
            console.log('Mise à jour réussie', response);
            alert('Profil mis à jour avec succès');
          },
          error: (err) => {
            console.error('Erreur lors de la mise à jour', err);
            alert('Échec de la mise à jour');
          }
        });
      }
      
      
      changePassword() {
        // Appelle ton backend pour changer le mot de passe
        console.log("Ancien:", this.oldPassword, "Nouveau:", this.newPassword);
      }
  
  
  }
  