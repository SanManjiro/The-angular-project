import { Injectable } from "@angular/core";
import { IEvenement } from "../models/event.interface";


@Injectable({ providedIn:"root" })
export class EvenementService{
  public listsEvents:IEvenement[] = [
    {
      id:1,
      nom: "Conférence Tech Africa 2025",
      description: "Événement annuel dédié aux nouvelles technologies et à l'innovation en Afrique.",
      date: "2025-09-12",
      heure: "09:00",
      lieu: "Palais des Congrès, Cotonou",
      categorie: "Conférence",
      image: "conference-tech.jpg",
      participants: 328,
      placeTotal: 500,
      organisateur: "AfricaTech Group",
      montant: 15000
    },
    {
      id:2,
      nom: "Atelier d'initiation à la photographie",
      description: "Apprenez les bases de la photographie avec un professionnel",
      date: "2025-08-22",
      heure:" 14:00",
      lieu: "Maison de la Culture, Porto-Novo",
      categorie: "Atelier",
      image:"photo-workshop.jpg",
      participants: 18,
      placeTotal: 25,
      organisateur: "Vision Studio",
      montant: 5000
    },
    {
      id:3,
      nom: "Salon de l'Emploi Jeune",
      description: "Rencontrez des entreprises qui recrutent et boostez votre carrière.",
      date: "2025-09-02",
      heure: "10:00",
      lieu: "Stade Général Mathieu Kérékou",
      categorie: "Salon",
      image: "emploi-jeune.jpg",
      participants: 970,
      placeTotal: 1200,
      organisateur: "Ministère du Travail",
      montant: 0
    },
    {
      id:4,
      nom:" Concert live de Kizz Daniel",
      description: "Une soirée inoubliable avec le célèbre artiste nigérian.",
      date: "2025-10-18",
      heure: "20:30",
      lieu: "Stade de l'Amitié",
      categorie: "Concert",
      image: "kizz-daniel.jpg",
      participants: 8000,
      placeTotal: 10000,
      organisateur: "SkyMusic",
      montant: 10000
    },
    {
      id:5,
      nom: 'Hackathon Jeunes Développeurs',
      description: "72 heures pour créer une application web ou mobile innovante",
      date: "2025-08-28",
      heure:"08:00",
      lieu: "Epitech Cotonou",
      categorie: "Hackathon",
      image: "hackathon.jpg",
      participants: 110,
      placeTotal: 150,
      organisateur: "Dev Benin",
      montant: 2000
    },
    {
      id:6,
      nom: "Exposition d'Art Contemporain",
      description: "Œuvres d'artistes locaux et internationaux en exposition.",
      date: "2025-09-05",
      heure:" 16:00",
      lieu: "Institut Français",
      categorie: "Exposition",
      image: "expo-art.jpg",
      participants: 320,
      placeTotal: 400,
      organisateur: "Galerie Lumière",
      montant: 2000
    },
    {
      id:7,
      nom: "Séance de Yoga en Plein Air",
      description: "Venez vous détendre et faire le plein d'énergie en pleine nature.",
      date: "2025-08-20",
      heure: "07:30",
      lieu: "Jardin Botanique de Cotonou",
      categorie: "Bien-être",
      image: "yoga-plein-air.jpg",
      participants: 45,
      placeTotal: 60,
      organisateur: "ZenLife Bénin",
      montant: 1000
    },
    {
      id:8,
      nom: "Formation en Cybersécurité",
      description: "Introduction aux fondamentaux de la cybersécurité et protection des données.",
      date: "2025-09-10",
      heure:" 09:30",
      lieu: "Université d'Abomey-Calavi",
      categorie: "Formation",
      image: "cybersecurity.jpg",
      participants: 80,
      placeTotal: 100,
      organisateur:" SecuTech",
      montant: 7500
    },
    {
      id:9,
      nom: "Projection de film : Les Héritiers",
      description: "Projection gratuite suivie d'un débat avec le réalisateur.",
      date: "2025-08-25",
      heure: "18:00",
      lieu: "Canal Olympia Wologuèdè",
      categorie: "Cinéma",
      image: "projection-film.jpg",
      participants: 200,
      placeTotal: 300,
      organisateur: "CinéBénin",
      montant: 0
    },
    {
      id:10,
      nom: "Marathon de Cotonou",
      description: "Course annuelle ouverte à tous, professionnels et amateurs.",
      date: "2025-11-02",
      heure: "06:00",
      lieu: "Boulevard de la Marina",
      categorie: "Sport",
      image: "marathon.jpg",
      participants: 1200,
      placeTotal: 1500,
      organisateur: "Ministère des Sports",
      montant: 3000
    },
    {
      id:11,
      nom: "Foire de l'Artisanat",
      description: "Venez découvrir et acheter des produits 100% faits main.",
      date: "2025-09-18",
      heure: "09:00",
      lieu: "Place des Martyrs",
      categorie: "Foire",
      image: "foire-artisanat.jpg",
      participants: 600,
      placeTotal: 800,
      organisateur: "ArtisBenin",
      montant: 0
    },
    {
      id:12,
      nom: "Conférence sur l'Intelligence Artificielle",
      description: "L'IA dans les services publics et entreprises africaines.",
      date: "2025-09-25",
      heure: "10:00",
      lieu: "ENAM, Cotonou",
      categorie: "Conférence",
      image: "ai-conference.jpg",
      participants: 150,
      placeTotal: 200,
      organisateur:" SmartAfrica",
      montant: 10000
    },
    {
      id:13,
      nom: "Tournoi de eSport FIFA 25",
      description: "Compétition ouverte à tous avec prix pour les gagnants.",
      date: "2025-10-12",
      heure: "13:00",
      lieu:" Centre Culturel Américain",
      categorie: "Jeu vidéo",
      image: "esport-fifa.jpg",
      participants: 64,
      placeTotal: 64,
      organisateur: "GameZone Bénin",
      montant: 2500
    },
    {
      id:14,
      nom: "Spectacle de danse contemporaine",
      description: "Performance artistique par la troupe Éclat d'Afrique.",
      date: "2025-09-20",
      heure: "19:00",
      lieu: "Théâtre de Verdure",
      categorie: "Spectacle",
      image: "danse.jpg",
      participants: 280,
      placeTotal: 300,
      organisateur: "Éclat d'Afrique",
      montant: 3000
    },
    {
      id:15,
      nom: "Séminaire : Créer sa Startup",
      description: "Deux jours pour apprendre à lancer sa startup en Afrique.",
      date: "2025-08-30",
      heure: "09:00",
      lieu: "Coworking TekXL",
      categorie: "Entrepreneuriat",
      image: "startup.jpg",
      participants: 70,
      placeTotal: 100,
      organisateur: "StartupAfrica",
      montant: 5000
    }
  ]
  
  getCategories():string[]{
    return [];
  }

  filterByCategorie(categorie:string):IEvenement[]{
    return [];
  }

  handleEventResearch(searchQuery:string):IEvenement[]{
    return [];
  }

  reserveEvent(eventId:string, ){

  }

}