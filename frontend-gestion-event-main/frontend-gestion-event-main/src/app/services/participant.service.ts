import { Injectable } from '@angular/core';
import { Participant } from '../models/participant.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ParticipantService {

  private apiUrl = 'http://localhost:8087/api/users'; // Adapte le port si nécessaire

  constructor(private http: HttpClient) { }

  // Récupère tous les utilisateurs avec le rôle PARTICIPANT
  getAll(): Observable<Participant[]> {
    return this.http.get<Participant[]>(`${this.apiUrl}/role/PARTICIPANT`);
  }

  // (Optionnel) Ajouter un participant
  add(participant: Participant): Observable<Participant> {
    return this.http.post<Participant>(`${this.apiUrl}/add`, participant);
  }

  // (Optionnel) Supprimer un participant
  delete(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // (Optionnel) Mettre à jour un participant
  update(id: string, participant: Participant): Observable<Participant> {
    return this.http.put<Participant>(`${this.apiUrl}/${id}`, participant);
  }

  updateStatus(id: string, statut: string): Observable<any> {
    const token = localStorage.getItem('token'); // Assure-toi que le token est bien stocké
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  
    return this.http.put(`http://localhost:8087/api/participants/${id}/statut`, { statut }, { headers });
  }
  

  deleteParticipant(id: string): Observable<void> {
    return this.http.delete<void>(`http://localhost:8087/api/participants/delete/${id}`);
  }

 

  
}
