import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EvenementService } from '../services/evenement.service';
import { IEvenement } from '../models/event.interface';
import { ModalService } from '../services/modal.service';

@Component({
  selector: 'app-event-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-calendar.component.html',
  styleUrl: './event-calendar.component.css',
})
export class EventCalendarComponent {
  formDate: string = '';
  show: boolean = false;

  public filteredEvenement: IEvenement[] = [];
  public evenement_display: IEvenement | undefined;

  constructor(
    public evenementService: EvenementService,
    public modalService: ModalService
  ) {
    //on definit une date par defaut
    const today = new Date();
    this.formDate = `${today.getFullYear()}-${String(today.getDay()).padStart(
      2,
      '0'
    )}-${today.getDate() + 1}`;
    console.log(this.formDate);
    this.filteredEvenement = this.evenementService.filterEventByDate(
      this.formDate
    );
  }

  handleDateSelect(e: Event) {
    const date = (e.currentTarget as HTMLInputElement).value;
    this.formDate = date;
    this.filteredEvenement = this.evenementService.filterEventByDate(date);
  }

  openModal(currentEvent: IEvenement) {
    this.modalService.openModal(currentEvent);
  }
}
