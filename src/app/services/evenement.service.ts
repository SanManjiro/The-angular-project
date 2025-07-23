import { Injectable } from '@angular/core';
import { IEvenement } from '../models/event.interface';

@Injectable({ providedIn: 'root' })
export class EvenementService {
  
  public listsEvents: IEvenement[] = [
    {
      id: 1,
      nom: 'Conférence Tech Africa 2025',
      description:
        "Événement annuel dédié aux nouvelles technologies et à l'innovation en Afrique.",
      date: '2025-09-12',
      heure: '09:00',
      lieu: 'Palais des Congrès, Cotonou',
      categorie: 'Conférence',
      image: '/events/page_1_thumb_large.webp',
      participants: 328,
      placeTotal: 500,
      organisateur: 'AfricaTech Group',
      montant: 15000,
    },
    {
      id: 2,
      nom: "Atelier d'initiation à la photographie",
      description:
        'Apprenez les bases de la photographie avec un professionnel',
      date: '2025-08-22',
      heure: ' 14:00',
      lieu: 'Maison de la Culture, Porto-Novo',
      categorie: 'Conférence',
      image: '/events/logo_photomaniac.jpg',
      participants: 18,
      placeTotal: 25,
      organisateur: 'Vision Studio',
      montant: 5000,
    },
    {
      id: 3,
      nom: "Salon de l'Emploi Jeune",
      description:
        'Rencontrez des entreprises qui recrutent et boostez votre carrière.',
      date: '2025-09-02',
      heure: '10:00',
      lieu: 'Stade Général Mathieu Kérékou',
      categorie: 'Conférence',
      image: '/events/salon_emploi.jpeg',
      participants: 970,
      placeTotal: 1200,
      organisateur: 'Ministère du Travail',
      montant: 0,
    },
    {
      id: 4,
      nom: ' Concert live de Kizz Daniel',
      description: 'Une soirée inoubliable avec le célèbre artiste nigérian.',
      date: '2025-10-18',
      heure: '20:30',
      lieu: "Stade de l'Amitié",
      categorie: 'Concert',
      image: '/events/Kizz-Daniel.webp',
      participants: 8000,
      placeTotal: 10000,
      organisateur: 'SkyMusic',
      montant: 10000,
    },
    {
      id: 5,
      nom: 'Hackathon Jeunes Développeurs',
      description:
        '72 heures pour créer une application web ou mobile innovante',
      date: '2025-08-28',
      heure: '08:00',
      lieu: 'Epitech Cotonou',
      categorie: 'Hackathon',
      image: '/events/VISUAL_ANALYSIS__2_.png',
      participants: 110,
      placeTotal: 150,
      organisateur: 'Dev Benin',
      montant: 2000,
    },
    {
      id: 6,
      nom: "Exposition d'Art Contemporain",
      description: "Œuvres d'artistes locaux et internationaux en exposition.",
      date: '2025-09-05',
      heure: ' 16:00',
      lieu: 'Institut Français',
      categorie: 'Exposition',
      image:
        '/events/xl_Couverture_publication_jeunesse_vox_2023_e56bed5202.webp',
      participants: 320,
      placeTotal: 400,
      organisateur: 'Galerie Lumière',
      montant: 2000,
    },
    {
      id: 7,
      nom: 'Séance de Yoga en Plein Air',
      description:
        "Venez vous détendre et faire le plein d'énergie en pleine nature.",
      date: '2025-08-20',
      heure: '07:30',
      lieu: 'Jardin Botanique de Cotonou',
      categorie: 'Sport',
      image: '/events/yoga-plein-air.webp',
      participants: 45,
      placeTotal: 60,
      organisateur: 'ZenLife Bénin',
      montant: 1000,
    },
    {
      id: 8,
      nom: 'Formation en Cybersécurité',
      description:
        'Introduction aux fondamentaux de la cybersécurité et protection des données.',
      date: '2025-09-10',
      heure: ' 09:30',
      lieu: "Université d'Abomey-Calavi",
      categorie: 'Hackathon',
      image: '/events/formation-cybersecurite-tout-savoir.jpg',
      participants: 80,
      placeTotal: 100,
      organisateur: ' SecuTech',
      montant: 7500,
    },
    {
      id: 9,
      nom: 'Projection de film : Les Héritiers',
      description: "Projection gratuite suivie d'un débat avec le réalisateur.",
      date: '2025-08-25',
      heure: '18:00',
      lieu: 'Canal Olympia Wologuèdè',
      categorie: 'Cinéma',
      image: '/events/CO_Yaounde_Exterieur-700x525.jpg.webp',
      participants: 200,
      placeTotal: 300,
      organisateur: 'CinéBénin',
      montant: 0,
    },
    {
      id: 10,
      nom: 'Marathon de Cotonou',
      description:
        'Course annuelle ouverte à tous, professionnels et amateurs.',
      date: '2025-11-02',
      heure: '06:00',
      lieu: 'Boulevard de la Marina',
      categorie: 'Sport',
      image: '/events/1920_purplewaveontheroadrunning-268330.jpg',
      participants: 1200,
      placeTotal: 1500,
      organisateur: 'Ministère des Sports',
      montant: 3000,
    },
  ];

  //faire une copie pour éviter de modifier accidentenllement nos données pendant la manipulation ou
  //les operations de filtrage (deep copy/shallow copy)
  private eventsCopy: IEvenement[] = [...this.listsEvents];

  getCategories(): string[] {
    const categories = this.eventsCopy.map((ev) => ev.categorie);
    //on doit retourner les categories sans doublons
    return Array.from(new Set(categories));
  }

  filterByCategorie(categorie: string): void {
    if (categorie === 'Tous') this.listsEvents = [...this.eventsCopy];
    else
      this.listsEvents = this.eventsCopy.filter(
        (event) => event.categorie === categorie
      );
  }

  handleEventResearch(searchQuery: string): void{
    if (searchQuery === '') this.listsEvents = [...this.eventsCopy];
    else
      this.listsEvents = this.eventsCopy.filter(
        (event) =>
          event.categorie.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.nom.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }

  reserveEvent(eventId: number, nombrePlacesReservees:number) {
    this.listsEvents = this.eventsCopy.map((event) => {
      if(event.id === eventId) {
        event.participants = event.participants + nombrePlacesReservees;
        return event;
      }
      return event;
    })
  }


  filterEventByDate(date:string):IEvenement[]{
    return this.eventsCopy.filter((ev) => ev.date === date);
  }

  
}
