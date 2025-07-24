import { Routes } from '@angular/router';
import { EventsListWrapperComponentComponent } from './events-list-wrapper-component/events-list-wrapper-component.component';
import { EventCalendarComponent } from './event-calendar/event-calendar.component';

export const routes: Routes = [
  {
    path:"",
    component:EventsListWrapperComponentComponent
  },
  {
    path:"calendrier",
    component:EventCalendarComponent
  }
];
