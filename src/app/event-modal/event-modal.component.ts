import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../services/modal.service';
import { IEvenement } from '../models/event.interface';
import { Subscription } from 'rxjs';
import { IReservation } from '../models/reservation.interface';
import { ReservationService } from '../services/reservation-service';

@Component({
  selector: 'app-event-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './event-modal.component.html',
  styleUrl: './event-modal.component.css',
})
export class EventModalComponent implements OnInit, OnDestroy {
  isOpen = false;
  currentEvent: IEvenement | null = null;
  participants = 1;

  // Données du formulaire
  public nomComplet: string = '';
  public email: string = '';
  public telephone: string = '';
  public demandesSpeciales?: string = '';
  public formError?: string = '';
  public successMessage?: string = '';

  private subscriptions: Subscription[] = [];

  constructor(
    private modalService: ModalService,
    private reservationService: ReservationService
  ) {}

  /*Cette méthode s'exécute la premiere fois que le composant est monter */
  ngOnInit() {
    //on enrégistre dans un tableau toutes les souscriprions qu'on a fait aux obervables
    //et comme ça lorsque le composant sera démonté, on pourra clean toutes les souscriptions en une fois
    this.subscriptions.push(
      // Par défaut le modal est en close
      //on souscrit à l'observable et
      //on indique que selon les changements d etats de isOpen,nous on veut modifier le style
      this.modalService.isOpen$.subscribe((isOpen) => {
        this.isOpen = isOpen;
        if (isOpen) {
          document.body.style.overflow = 'hidden';
        } else {
          document.body.style.overflow = 'auto';
        }
      }),
      //quant à celui ci il recupere l'evenement qui a declenchee l'ouverture du modal et
      //le definit comme currentEvent
      this.modalService.eventData$.subscribe((event) => {
        this.currentEvent = event;
        //lorqu'un nouvel evenement est cliquee, on clean le contenu du form
        if (event) {
          this.resetForm();
        }
      })
    );
  }

  //lorque le composant est demonté, on retire les evenements
  //et on clean l'observable et on reset l'etat du body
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
    this.formError = '';
  }

  onReserver() {
    if (this.currentEvent && this.nomComplet && this.email) {

      if(this.getPlacesRestantes() < this.participants){
         this.formError = "Nombres de participants excédants.";
         return;
      }

      const reservation: IReservation = {
        id:this.currentEvent.id,
        nomComplet: this.nomComplet,
        email: this.email,
        telephone: this.telephone,
        nombrePlacesReservees: +this.participants,
        demandesSpeciales: this.demandesSpeciales,
        total: this.getTotal(),
      };
      this.reservationService.addReservation(reservation);
      this.closeModal();
    } else {
     this.formError = 'Veuillez remplir tous les champs obligatoires.';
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

  // lorque le user clique hors du form, il faut close le modal
  onClickOutside(event: Event): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }
}
