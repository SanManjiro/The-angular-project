import { Component, OnInit } from '@angular/core';
import { IEvenement } from '../models/event.interface';
import { EvenementService } from '../services/evenement.service';
import { CommonModule } from '@angular/common';
import { EventCardComponentComponent } from "../event-card-component/event-card-component.component";

@Component({
  selector: 'app-events-list-wrapper-component',
  imports: [CommonModule, EventCardComponentComponent],
  templateUrl: './events-list-wrapper-component.component.html',
  styleUrl: './events-list-wrapper-component.component.css'
})
export class EventsListWrapperComponentComponent implements OnInit {
  constructor(public evenementService:EvenementService){};
  public evenements:IEvenement[] = [];

  ngOnInit(): void {
    this.evenements = this.evenementService.listsEvents;
  }
}
