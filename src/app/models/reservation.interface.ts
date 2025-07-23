export interface IReservation{
  id:number,
  nomComplet:string,
  email:string,
  telephone?:string,
  nombrePlacesReservees:number,
  demandesSpeciales?:string,
  total:number
}