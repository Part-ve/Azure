import { Component } from '@angular/core';
 
@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
 
 // discontinued=true ===> product is discontinued. no more available in the market
  // discontinued=false ===> product is active
 
  discontinued = true;
 
  stockCount=3;
 
  items=[
  {name:'Task A',status:'completed'},
  {name:'Task B',status:'InProgress'},
  {name:'Task C',status:'New'},
  {name:'Task D',status:'New'},
  {name:'Task E',status:'InProgress'}


  
   
  ]
 
}
 