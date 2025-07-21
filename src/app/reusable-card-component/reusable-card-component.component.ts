import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-reusable-card-component',
  imports: [],
  templateUrl: './reusable-card-component.component.html',
  styleUrl: './reusable-card-component.component.css'
})
export class ReusableCardComponentComponent {

  @Input() titre:string = '';
  @Input() nombre:number = 0;
  
}
