 import { Injectable } from '@angular/core';
  import { HttpClient } from '@angular/common/http';
  import { Observable } from 'rxjs';
  
  @Injectable({
    providedIn: 'root'
  })
  export class AuthService {
    
    private apiUrl = 'http://localhost:8087/auth/login';
    
    constructor(private http: HttpClient) {}
  
    login(email: string, motDePasse: string): Observable<any> {
      return this.http.post(this.apiUrl, { email, motDePasse });
    }

    setToken(token: string): void {
      localStorage.setItem('token', token);
    }
  
    getToken(): string | null {
      return localStorage.getItem('token');
    }
  
    // On bosse uniquement avec localStorage
    setUserData(userData: any): void {
      localStorage.setItem('user', JSON.stringify(userData));
    }
  
    getUserData(): any {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    }
  
    logout(): void {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      localStorage.removeItem('role');
    }

 
  }