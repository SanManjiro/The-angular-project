import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IEvenement } from '../models/event.interface';

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  private isOpenSubject = new BehaviorSubject<boolean>(false);
  private eventDataSubject = new BehaviorSubject<IEvenement | null>(null);

  isOpen$ = this.isOpenSubject.asObservable();
  eventData$ = this.eventDataSubject.asObservable();

  openModal(event: IEvenement) {
    this.eventDataSubject.next(event);
    this.isOpenSubject.next(true);
  }

  closeModal() {
    this.isOpenSubject.next(false);
    this.eventDataSubject.next(null);
  }
}
