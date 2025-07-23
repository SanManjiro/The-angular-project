import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EvenementService } from '../services/evenement.service';
import { IEvenement } from '../models/event.interface';

@Component({
  selector: 'app-event-calendar',
  standalone:true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './event-calendar.component.html',
  styleUrl: './event-calendar.component.css'
})


export class EventCalendarComponent {
  date: string |undefined
  show:boolean=false
  public evenement_display:IEvenement | undefined

  public evenements:IEvenement[] = [];
  constructor(public service: EvenementService){
    this.evenements=this.service.listsEvents;
  }
  handleSubmit()
  {
    this.show=false;
    // console.log(`ma date ${this.date}`)
    this.evenements.forEach(evenement=>{
      console.log(evenement.date);
      if (this.date==evenement.date) {
        this.evenement_display=evenement
        console.log('show');
        this.show=true
        console.log('show');
        
      }
    })
  }
}


