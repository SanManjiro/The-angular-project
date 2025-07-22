import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../services/modal.service';
import { IEvenement } from '../models/event.interface';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-event-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './event-modal.component.html',
  styleUrls: ['./event-modal.component.css'],
})
export class EventModalComponent implements OnInit, OnDestroy {
  isOpen = false;
  currentEvent: IEvenement | null = null;
  participants = 1;

  // Données du formulaire
  nomComplet = '';
  email = '';
  telephone = '';
  demandesSpeciales = '';

  private subscriptions: Subscription[] = [];

  constructor(private modalService: ModalService) {}

  ngOnInit() {
    this.subscriptions.push(
      this.modalService.isOpen$.subscribe((isOpen) => {
        this.isOpen = isOpen;
        if (isOpen) {
          document.body.style.overflow = 'hidden';
        } else {
          document.body.style.overflow = 'auto';
        }
      }),
      this.modalService.eventData$.subscribe((event) => {
        this.currentEvent = event;
        if (event) {
          this.resetForm();
        }
      })
    );
  }

  ngOnDestroy() {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
    document.body.style.overflow = 'auto';
  }

  closeModal() {
    this.modalService.closeModal();
  }

  resetForm() {
    this.nomComplet = '';
    this.email = '';
    this.telephone = '';
    this.demandesSpeciales = '';
    this.participants = 1;
  }

  onReserver() {
    if (this.currentEvent && this.nomComplet && this.email) {
      console.log('Réservation:', {
        event: this.currentEvent,
        nomComplet: this.nomComplet,
        email: this.email,
        telephone: this.telephone,
        participants: this.participants,
        demandesSpeciales: this.demandesSpeciales,
        total: this.getTotal(),
      });

      alert('Réservation effectuée avec succès !');
      this.closeModal();
    } else {
      alert('Veuillez remplir tous les champs obligatoires.');
    }
  }

  getTotal(): number {
    return this.currentEvent
      ? this.currentEvent.montant * this.participants
      : 0;
  }

  getPlacesRestantes(): number {
    return this.currentEvent
      ? Math.max(
          0,
          this.currentEvent.placeTotal - this.currentEvent.participants
        )
      : 0;
  }

  onBackdropClick(event: Event) {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }
}
