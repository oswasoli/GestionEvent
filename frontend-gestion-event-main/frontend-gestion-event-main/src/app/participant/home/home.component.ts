import { Component, OnInit } from '@angular/core';
import { Evenement } from '../../models/evenement.model';
import { EvenementService } from '../../services/evenement.service';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  
})
export class HomeComponent  {
  evenements: Evenement[] = [];

  constructor(private evenementService: EvenementService) {}

  ngOnInit(): void {
    this.evenementService.getAllEvenements().subscribe({
      next: (data) => (this.evenements = data),
      error: (err) => console.error('Erreur lors de la récupération des événements', err)
    });
  }
  
}