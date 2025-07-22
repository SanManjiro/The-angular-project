import { Component, Input } from '@angular/core';
import { IEvenement } from '../models/event.interface';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ModalService } from '../services/modal.service';

@Component({
  selector: 'app-event-card-component',
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './event-card-component.component.html',
  styleUrl: './event-card-component.component.css',
})
export class EventCardComponentComponent {
  @Input() evenement!: IEvenement;

  constructor(private modalService: ModalService) {}

  getPlacesRestantes(): number {
    return Math.max(0, this.evenement.placeTotal - this.evenement.participants);
  }

  openModal() {
    this.modalService.openModal(this.evenement);
  }
}
