import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-connexion',
  templateUrl: './connexion.component.html',
  styleUrls: ['./connexion.component.css']
})
export class ConnexionComponent {
  
  email = '';
  motDePasse = '';
  showPassword = false;
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    this.authService.login(this.email, this.motDePasse).subscribe({
      next: (res: any) => {
        console.log('Connexion réussie', res);
  
        // Sauvegarder tout de manière propre
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);
  
        // Sauvegarder utilisateur
        this.authService.setUserData({
          id: res.id,  
          nom: res.nom,
          prenom: res.prenom,
          email: res.email,
          imageUrl:res.imageUrl
        });
  
        this.redirectBasedOnRole(res.role);
      },
      error: (err: any) => {
        console.error('Erreur de connexion', err);
        this.errorMessage = err.error?.error || 'Erreur inconnue lors de la connexion';
      }
    });
  }

  

    

  private redirectBasedOnRole(role: string) {
    if (role === 'admin') {
      this.router.navigate(['/admin-dashboard']);
    } else if (role === 'personnel') {
      this.router.navigate(['/personnel-dashboard']);
   
    } else {
      this.router.navigate(['/home']);  // Si aucun rôle spécifique n'est trouvé
    }
  }}