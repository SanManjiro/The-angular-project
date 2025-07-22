import { Component, OnInit } from '@angular/core';
import { EvenementService } from '../services/evenement.service';
import { IEvenement } from '../models/event.interface';
import { CommonModule } from '@angular/common';
import { ReusableCardComponentComponent } from '../reusable-card-component/reusable-card-component.component';

interface Iinfo {titre:string,nombre:number};

@Component({
  selector: 'app-events-info',
  imports: [CommonModule,ReusableCardComponentComponent],
  templateUrl: './events-info.component.html',
  styleUrl: './events-info.component.css'
})
export class EventsInfoComponent  {
    constructor(private evenement:EvenementService){};
    public listItems:IEvenement[]  = [];
    public eventsInfo:Iinfo[]= [];

    

    getEvenementsDiponibles(){
      return this.evenement.listsEvents.length;
    }

}
