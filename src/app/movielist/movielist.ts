import { Component } from '@angular/core';
 
@Component({
  selector: 'app-movielist',
  standalone: false,
  templateUrl: './movielist.html',
  styleUrl: './movielist.css',
})
export class MovieList {
movies:Movie[]=[
  {movieid:1,moviename:"MALAIKOTAI VALIBAN",price:400},
  {movieid:2,moviename:"ODIYAN",price:450},
  {movieid:3,moviename:"BARROZ",price:440}
];
 
 
 
// Mymovies:Array<Movie>=[
//    {movieid:1,moviename:"Avengers",price:400},
//   {movieid:2,moviename:"GodFather",price:450},
//   {movieid:3,moviename:"Toxic",price:440}
// ];
 
bookedMovies:Movie[]=[];
 
bookTicket(movie:Movie)
{
  this.bookedMovies.push(movie);
}
}
 
 