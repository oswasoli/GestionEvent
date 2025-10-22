import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AffectationService } from 'src/app/services/affectation.service';
import { Evenement, EvenementService } from 'src/app/services/evenement.service';
import { PersonnelService } from 'src/app/services/personnel.service';

@Component({
  selector: 'app-affecter-personnel',
  templateUrl: './affecter-personnel.component.html',
  styleUrls: ['./affecter-personnel.component.css']
})
export class AffecterPersonnelComponent implements OnInit {
  evenementId!: string;
  evenement: any;
  selectedRole: string = '';
  personnelsDisponibles: any[] = [];
  selectedPersonnel: any;
  isLoading: boolean = false;
  affectationsExistantes: any[] = [];
  besoinsAvecCompteur: any[] = [];
  currentRoleIndex: number = 0;
  affectationsTemporaires: any[] = [];

  constructor(
    private personnelService: PersonnelService,
    private affectationService: AffectationService,
    private evenementService: EvenementService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.evenementId = this.route.snapshot.paramMap.get('id')!;
    this.loadEventDetails();
  }

  loadEventDetails(): void {
    this.isLoading = true;
    this.evenementService.getEvenementById(this.evenementId).subscribe({
      next: (event) => {
        this.evenement = event;
        this.initializeBesoins();
        this.loadAffectationsExistantes();
        this.isLoading = false;
      },
      error: (err) => {
        // Gestion d'erreur
      }
    });
  }

  initializeBesoins(): void {
    // Crée une copie des besoins avec un compteur d'affectation
    this.besoinsAvecCompteur = this.evenement.besoins.map((b: any) => ({
      ...b,
      affectes: 0 // Initialisé à 0, sera mis à jour après loadAffectationsExistantes()
    }));

    // Charge les affectations existantes pour mettre à jour les compteurs
    this.loadAffectationsExistantes();
  }

  loadAffectationsExistantes(): void {
    this.affectationService.getAffectationsByEvent(this.evenementId).subscribe({
      next: (affectations) => {
        this.affectationsExistantes = affectations;
        this.updateBesoinsCompteurs();
        this.setupCurrentRole();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des affectations', err);
      }
    });
  }

  updateBesoinsCompteurs(): void {
    // Réinitialise les compteurs
    this.besoinsAvecCompteur.forEach(b => b.affectes = 0);

    // Met à jour les compteurs basés sur les affectations existantes
    this.affectationsExistantes.forEach(aff => {
      const besoin = this.besoinsAvecCompteur.find(b => b.rolePersonnelle === aff.role);
      if (besoin) {
        besoin.affectes++;
      }
    });
  }

  setupCurrentRole(): void {
    // Trouve le premier rôle qui n'est pas encore complet
    const roleNonComplet = this.besoinsAvecCompteur.find(b => b.affectes < b.nombre);
    this.selectedRole = roleNonComplet?.rolePersonnelle || '';
    
    if (this.selectedRole) {
      this.loadPersonnelForCurrentRole();
    }
  }

  loadPersonnelForCurrentRole(): void {
    if (!this.selectedRole) return;
    
    this.isLoading = true;
    const dateFormatee = new Date(this.evenement.date).toISOString().split('T')[0];
    
    this.personnelService.getPersonnelsDisponibles(this.selectedRole, dateFormatee).subscribe({
      next: (personnels) => {
        // Filtre les personnels déjà affectés
        const personnelsAffectesIds = this.affectationsExistantes
          .filter(a => a.role === this.selectedRole)
          .map(a => a.personnel.id);
        
        this.personnelsDisponibles = personnels.filter(
          p => !personnelsAffectesIds.includes(p.id)
        );
        this.isLoading = false;
      },
      error: (err) => {
        // Gestion d'erreur
      }
    });
  }


  supprimerAffectation(affectationId: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette affectation ?')) {
      // Vérifie si c'est une affectation temporaire
      const isTemporaire = affectationId.startsWith('temp-');
  
      if (isTemporaire) {
        this.affectationsTemporaires = this.affectationsTemporaires.filter(
          a => a.id !== affectationId
        );
      } else {
        this.affectationsExistantes = this.affectationsExistantes.filter(
          a => a.id !== affectationId
        );
        // Ici tu peux aussi appeler ton service pour supprimer dans la base
        this.affectationService.supprimerAffectation(affectationId).subscribe({
          next: () => console.log('Affectation supprimée du serveur'),
          error: (err) => console.error('Erreur lors de la suppression', err)
        });
      }
  
      this.updateBesoinsCompteurs();
      this.setupCurrentRole();
    
    }
  }
  

  getCurrentBesoin() {
    return this.besoinsAvecCompteur.find(b => b.rolePersonnelle === this.selectedRole);
  }
  getTotalAffectes(): number {
    return this.besoinsAvecCompteur.reduce((total, besoin) => total + (besoin.affectes || 0), 0);
  }
  
  getTotalBesoin(): number {
    return this.besoinsAvecCompteur.reduce((total, besoin) => total + (besoin.nombre || 0), 0);
  }
  affecterPersonnel(): void {
    if (!this.selectedPersonnel || !this.selectedRole) {
      console.warn('Veuillez sélectionner un personnel');
      return;
    }
  
    this.isLoading = true;
  
    this.affectationService.affecterPersonnel(
      this.selectedPersonnel.id,
      this.evenementId,
      this.selectedRole
    ).subscribe({
      next: (newAffectation) => {
        // Ajouter directement dans la liste existante
        this.affectationsExistantes.push({
          id: newAffectation.id, // récupéré depuis la réponse du backend
          personnel: this.selectedPersonnel,
          role: this.selectedRole
        });
  
        this.updateBesoinsCompteurs();
        this.toastr.success('Personnel affecté avec succès');
        this.selectedPersonnel = null;
        this.setupCurrentRole();
      },
      error: (error) => {
        console.error(error);
        console.error('Erreur lors de l\'affectation');
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

}