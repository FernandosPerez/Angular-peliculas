import { Component, OnInit } from '@angular/core';
import { ListadoPeliculasComponent } from "../peliculas/listado-peliculas/listado-peliculas.component";

@Component({
  selector: 'app-landing-page',
  imports: [ListadoPeliculasComponent],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css'
})
export class LandingPageComponent implements OnInit {

   ngOnInit(): void {
setTimeout(() => {
    
    this.peliculasEnCines=[
    {
    titulo:"Spider-man",
    fechaLanzamiento : new Date(),
    precio: 1400.99,
    poster:'https://images.fathomevents.com/image/upload/w_400,dpr_2,f_auto,q_auto/v1750976192/Events/2025/1994/SpiderMan_1_1000x1480_FE_Thumbnail.jpg.jpg'
    },
    {
    titulo:"Hellraiser",
    fechaLanzamiento : new Date("2016-05-03"),
    precio: 300.99,
    poster:'https://m.media-amazon.com/images/I/81iLehnKBsL._UF894,1000_QL80_.jpg'
    },
    {
    titulo:"007 Skyfall",
    fechaLanzamiento : new Date("2019-02-23"),
    precio: 3000.75,
    poster:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIkTaT4RIYo34ub48Nho5VBewkouVl2lhvMQ&s'
    },{
    titulo:"Matrix Resurrección",
    fechaLanzamiento : new Date("2020-12-09"),
    precio: 460,
    poster:'https://m.media-amazon.com/images/I/71I3-ZNLZKL._UF894,1000_QL80_.jpg'
    },{
    titulo:"Sense 8",
    fechaLanzamiento : new Date("2022-10-03"),
    precio: 12.45,
    poster:'https://m.media-amazon.com/images/M/MV5BMjA4MTEyMzcwMl5BMl5BanBnXkFtZTgwMTIwODczNTM@._V1_.jpg'
    }
    ];

    this.peliculasProximosEstrenos=[
    {
    titulo:"Euforia",
    fechaLanzamiento : new Date("2022-06-22"),
    precio: 200,
    poster:'https://images.justwatch.com/poster/306105341/s718/euphoria.jpg'
    },{
    titulo:"Erin Brockovich",
    fechaLanzamiento : new Date("2007-11-30"),
    precio: 23,
    poster:'https://m.media-amazon.com/images/S/pv-target-images/4299fbdc0fce0146e5e9dfb8c82c86d99beee81b59fc4ce3e04bc7a0615ef7ec.jpg'
    },{
    titulo:"Valerian",
    fechaLanzamiento : new Date("2022-09-06"),
    precio: 35,
    poster:'https://m.media-amazon.com/images/I/918CG3lYLiL._UF894,1000_QL80_.jpg'
    },{
    titulo:"Alita Battle Angel",
    fechaLanzamiento : new Date("2018-03-17"),
    precio: 8.95,
    poster:'https://m.media-amazon.com/images/M/MV5BYmZhZGQzM2MtMWEyZC00YTU1LTk4YTQtMTg3ZjEzM2U1NTkxXkEyXkFqcGc@._V1_.jpg'
    },{
    titulo:"El Amateur",
    fechaLanzamiento : new Date("2025-08-12"),
    precio: 70.50,
    poster:'https://m.media-amazon.com/images/M/MV5BYjhkZjM3ZWYtMjUxMS00YzhlLTkxZWYtMzhkMzFhOTQ1NjRkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'
    },{
    titulo:"X-MEN Apocalipsis",
    fechaLanzamiento : new Date("2024-02-26"),
    precio: 29.56,
    poster:'https://m.media-amazon.com/images/I/916aPWJEEEL._UF894,1000_QL80_.jpg'
    }
    ];
  }, 100);

  }
  peliculasEnCines!:any[];
  peliculasProximosEstrenos!:any[];

}
