import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  adminName: string = '';
  adminEmail: string = '';
  
  today: Date = new Date();

  links = [
    { title: 'Catégories',  icon: 'fas fa-list', route: '/admin-dashboard/categories', },
    { title: 'Événements', icon: 'bi bi-calendar-event', route: '/admin-dashboard/events' },
    { title: 'Personnel', icon: 'bi bi-person-circle', route:'/admin-dashboard/personnel' },
  
    { title: 'Inscriptions', icon: 'bi bi-person-check', route: '/admin-dashboard/demande_inscription' },
   
   
  ];

  constructor(private router: Router, private authService: AuthService) { }

  ngOnInit(): void {
    const role = localStorage.getItem('role');
  
    if (role !== 'admin') {
      this.router.navigate(['/connexion']);
      return;
    }
  
    const user = this.authService.getUserData();
    
    if (user) {
      this.adminName = `${user.prenom} ${user.nom}`;
      this.adminEmail = user.email;
    } else {
      // Si jamais les infos ne sont pas dans le localStorage -> sécurité
      this.router.navigate(['/connexion']);
    }
  }


  
  

  // Fonction de navigation
  navigate(route: string) {
    this.router.navigate([route]);
  }

  // Fonction de déconnexion
  logout() {
    localStorage.clear();  // Vider le localStorage
    this.router.navigate(['/connexion']);  // Redirection vers la page de connexion
  }
}