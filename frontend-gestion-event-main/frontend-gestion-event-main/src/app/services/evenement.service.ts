import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EvenementWithAffectations } from '../models/evenement-with-affectations.model';
import { Evenement } from '../models/evenement.model';




@Injectable({
  providedIn: 'root'
})
export class EvenementService {

  private baseUrl = 'http://localhost:8087/api/evenements';
   // adapt if needed
  constructor(private http: HttpClient) {}

  getAllEvenements(): Observable<Evenement[]> {
    return this.http.get<Evenement[]>(this.baseUrl);
  }

  getEvenementById(id: string): Observable<Evenement> {
    return this.http.get<Evenement>(`${this.baseUrl}/${id}`);
  }

  createEvenement(evenement: Evenement): Observable<Evenement> {
    return this.http.post<Evenement>(this.baseUrl, evenement);
  }

  /*updateEvenement(id: string, updates: Partial<Evenement>): Observable<Evenement> {
    // Convertir l'objet Evenement en un format compatible avec le backend
    const updateData: any = {};

    
    
    // Copier seulement les champs modifiés
    Object.keys(updates).forEach(key => {
        if (key !== 'id' && updates[key as keyof Evenement] !== undefined) {
            updateData[key] = updates[key as keyof Evenement];
        }
    });

    return this.http.patch<Evenement>(`${this.baseUrl}/${id}`, updateData);
}*/


updateEvenement(id: string, updates: Partial<Evenement>): Observable<Evenement> {
  // Préparer les données à envoyer
  const updateData: any = {};
  Object.keys(updates).forEach(key => {
    if (key !== 'id' && updates[key as keyof Evenement] !== undefined) {
      updateData[key] = updates[key as keyof Evenement];
    }
  });

  // Récupérer le token
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  });

  // Effectuer la requête PATCH avec les headers
  return this.http.patch<Evenement>(
    `${this.baseUrl}/${id}`,
    updateData,
    { headers }
  );

 
}




  deleteEvenement(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  getEvenementWithAffectations(id: string): Observable<EvenementWithAffectations> {
    return this.http.get<EvenementWithAffectations>(`${this.baseUrl}/${id}/details-complets`);
  }
  inscrireParticipant(eventId: string, participantData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/${eventId}/inscrire`, participantData);
  }
}


export { Evenement };

