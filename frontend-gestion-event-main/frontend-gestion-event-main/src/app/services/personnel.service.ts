import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PersonnelService {
  private apiUrlRegister = 'http://localhost:8087/auth/register'; // URL de ton endpoint de registre
  private apiUrlGetPersonnel = 'http://localhost:8087/api/users/role/personnel'; 
  private apiUrl = 'http://localhost:8087/api/users/role/personnel'; 
  private baseUrl = 'http://localhost:8087/api/personnel';
  constructor(private http: HttpClient) { }

  
  getPersonnelsDisponibles(role: string, date: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.baseUrl}/disponibles?competence=${role}&dateDisponibilite=${date}`
    ).pipe(
      catchError((error) => {
        console.error('Erreur lors de la récupération du personnel:', error);
        return throwError(() => new Error('Erreur lors de la récupération du personnel disponible'));
      })
    );
  }

  getAffectationsByPersonnel(personnelId: string): Observable<any[]> {
    return this.http.get<any[]>(`http://localhost:8087/api/personnel/${personnelId}/affectations`);
  }
  
  getAllPersonnel(): Observable<any> {
    const token = localStorage.getItem('token'); // Récupérer le token depuis localStorage
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.get(this.apiUrlGetPersonnel, { headers });
  }

  // Méthode pour ajouter un nouveau personnel
  addPersonnel(personnel: any): Observable<any> {
    return this.http.post(this.apiUrlRegister, personnel).pipe(
      catchError((error) => {
        console.error('Erreur lors de l\'ajout du personnel', error);
        return throwError(() => new Error(error)); // Propager l'erreur
      })
    );
  }

  updatePersonnel(id: string, updatedPersonnel: any): Observable<any> {
    const token = localStorage.getItem('token');
    console.log("Token intercepté :", token);
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

   return this.http.put(`http://localhost:8087/api/users/update/${id}`, updatedPersonnel, { headers });
  }

  deletePersonnel(id: string): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  
    return this.http.delete(`http://localhost:8087/api/users/delete/${id}`, { headers });
  }

  getUserById(id: string): Observable<any> {  // <--- ici on met "any"
    return this.http.get<any>(`http://localhost:8087/api/users/${id}`); 
  }
  

  addDisponibilites(personnelId: string, disponibilites: string[]): Observable<any> {
    return this.http.post(`http://localhost:8087/api/personnel/${personnelId}/disponibilites`, disponibilites);
  }

  addCompetences(personnelId: string, competences: string[]): Observable<any> {
    return this.http.post(
      `http://localhost:8087/api/personnel/${personnelId}/competences`,
      competences
    );
  }
  
  
  getDisponibilites(personnelId: string): Observable<string[]> {
    const params = new HttpParams().set('personnelId', personnelId);
    return this.http.get<string[]>(`${this.baseUrl}/disponibilites`, { params });
  }

  getCompetences(personnelId: string): Observable<string[]> {
    const params = new HttpParams().set('personnelId', personnelId);
    return this.http.get<string[]>(`${this.baseUrl}/competences`, { params });
  }


  getUserData() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    console.log('Données utilisateur stockées :', user); // Vérifiez si l'ID est présent
    return user;  // Assurez-vous que l'ID est inclus dans l'objet retourné
  }
  

}