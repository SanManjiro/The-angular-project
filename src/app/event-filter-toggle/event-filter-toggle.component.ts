import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IEvenement } from '../models/event.interface';
import { EvenementService } from '../services/evenement.service';

@Component({
  selector: 'app-event-filter-toggle',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-filter-toggle.component.html',
  styleUrls: ['./event-filter-toggle.component.css']
})
export class EventFilterToggleComponent implements OnInit {
  categories: string[] = [];
  currentCategory: string = '';
  filteredEvenements: IEvenement[] = [];
  allEvenements: IEvenement[] = [];

  constructor(private evenementService: EvenementService) {}

  ngOnInit(): void {
    this.allEvenements = this.evenementService.listsEvents;

    // Extraire les catégories uniques automatiquement
    this.categories = Array.from(new Set(this.allEvenements.map(e => e.categorie)));

    // Facultatif : sélectionner automatiquement la première catégorie
    if (this.categories.length > 0) {
      this.selectCategory(this.categories[0]);
    }
  }

  selectCategory(category: string) {
    this.currentCategory = category;
    this.filteredEvenements = this.allEvenements.filter(e => e.categorie === category);
  }
}
