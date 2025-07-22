import { Injectable } from '@angular/core';
import { IEvenement } from '../models/event.interface';

@Injectable({
  providedIn: 'root'
})
export class EvenementService {
  listsEvents: IEvenement[] = [
    {
      id: 1,
      nom: 'Marathon de Cotonou',
      description: 'Course à pied en centre-ville',
      lieu: 'Cotonou',
      categorie: 'Marathon'
    },
    {
      id: 2,
      nom: 'Séance Yoga Plage',
      description: 'Détente et relaxation au bord de la mer',
      lieu: 'Ouidah',
      categorie: 'Yoga'
    },
    {
      id: 3,
      nom: 'Projection Film Africain',
      description: 'Cinéma en plein air',
      lieu: 'Parakou',
      categorie: 'Projection de film'
    },
    {
      id: 4,
      nom: 'Marathon de Porto-Novo',
      description: 'Course longue distance',
      lieu: 'Porto-Novo',
      categorie: 'Marathon'
    },
  ];
}
