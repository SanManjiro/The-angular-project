import { Component } from '@angular/core';
import { WelcomeBannerComponent } from './welcome-banner/welcome-banner.component';
import { EventsInfoComponent } from './events-info/events-info.component';
import { EventFilterToggleComponent } from './event-filter-toggle/event-filter-toggle.component';
import { RouterOutlet, RouterModule } from '@angular/router';
import { EventModalComponent } from './event-modal/event-modal.component';
import { EventCalendarComponent } from './event-calendar/event-calendar.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterModule,
    EventsInfoComponent,
    EventFilterToggleComponent,
    RouterOutlet,
    WelcomeBannerComponent,
    EventModalComponent,
    EventCalendarComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'EventManager';
}
