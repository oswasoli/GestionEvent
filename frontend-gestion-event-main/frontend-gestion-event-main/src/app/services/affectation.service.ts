import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AffectationService {
  private baseUrl = 'http://localhost:8087/api/affectations';

  constructor(private http: HttpClient) {}

  affecterPersonnel(personnelId: string, evenementId: string, role: string): Observable<any> {
    const token = localStorage.getItem('token'); // Get JWT token from storage
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}` // Include in headers
    });

    return this.http.post(
      `${this.baseUrl}?personnelId=${personnelId}&evenementId=${evenementId}&role=${role}`,
      {}, // Empty body (since we're using query params)
      { headers }
    );
  }

  // Do the same for other methods
  getAffectationsByEvent(evenementId: string): Observable<any[]> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.get<any[]>(`${this.baseUrl}/evenement/${evenementId}`, { headers });
  }


  supprimerAffectation(affectationId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${affectationId}`);
  }
}
