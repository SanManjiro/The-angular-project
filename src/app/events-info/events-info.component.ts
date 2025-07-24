import { Component } from '@angular/core';
import { EvenementService } from '../services/evenement.service';
import { IEvenement } from '../models/event.interface';
import { CommonModule } from '@angular/common';
import { ReusableCardComponentComponent } from '../reusable-card-component/reusable-card-component.component';
import { Iinfo } from '../models/info.interface';
import { ReservationService } from '../services/reservation-service';

@Component({
  selector: 'app-events-info',
  imports: [CommonModule, ReusableCardComponentComponent],
  templateUrl: './events-info.component.html',
  styleUrl: './events-info.component.css',
})
export class EventsInfoComponent {
  constructor(
    private evenement: EvenementService,
    public reservationService: ReservationService
  ) {}
  public listItems: IEvenement[] = [];
  public eventsInfo: Iinfo[] = [];

  getParticipantsNumber(): number {
    if(this.evenement.listsEvents.length > 0){
     return this.evenement.listsEvents 
      .map((ev) => ev.participants)
      .reduce((acc, val) => acc + val); 
    }

    return 0;
  }

  getEvenementsDiponibles() {
    return this.evenement.listsEvents.length;
  }

}
