import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IEvenement } from '../models/event.interface';

@Injectable({
  providedIn: 'root'
})
export class EvenementService {
  private evenements: IEvenement[] = [
    { id: 1, nom: 'Conférence Web', date: '2025-08-01', lieu: 'Cotonou', categorie: 'Conférences' },
    { id: 2, nom: 'Yoga au bord de l’eau', date: '2025-08-05', lieu: 'Porto-Novo', categorie: 'Yoga' },
    { id: 3, nom: 'Marathon des sables', date: '2025-08-10', lieu: 'Parakou', categorie: 'Marathons' },
    { id: 4, nom: 'Concert Live', date: '2025-08-12', lieu: 'Cotonou', categorie: 'Concerts' },
  ];

  getEvenements(): Observable<IEvenement[]> {
    return of(this.evenements);
  }
}
