import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {
  categories: any[] = [];
  newCategory: any = { nom: '' };
  private apiUrl = 'http://localhost:8087/api/categories';

  constructor(private http: HttpClient) {}

  getAllCategories() {
    return this.http.get<any[]>(this.apiUrl);
  }
  addCategory(category: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, category);
  }

  updateCategory(id: string, category: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, category);
  }
  
  
 deleteCategory(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
