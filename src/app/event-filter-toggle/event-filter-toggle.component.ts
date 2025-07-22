import { Component, OnInit } from '@angular/core';
import { IEvenement } from '../models/event.interface'; // Corrige bien le chemin
import { EvenementService } from '../services/evenement.service';

@Component({
  selector: 'app-event-filter-toggle',
  templateUrl: './event-filter-toggle.component.html',
  styleUrls: ['./event-filter-toggle.component.css']
})
export class EventFilterToggleComponent implements OnInit {
  categories: string[] = ['Tout', 'Conférences', 'Concerts', 'Marathons', 'Yoga'];
  evenements: IEvenement[] = [];
  evenementsFiltres: IEvenement[] = [];

  constructor(private eventService: EvenementService) {}

  ngOnInit(): void {
    this.eventService.getIEvenements().subscribe((data: IEvenement[]) => {
      this.evenements = data;
      this.evenementsFiltres = data; // par défaut tous
    });
  }

  filtrerParCategorie(categorie: string) {
    if (categorie === 'Tout') {
      this.evenementsFiltres = this.evenements;
    } else {
      this.evenementsFiltres = this.evenements.filter(
        (e) => e.categorie === categorie
      );
    }
  }
}
