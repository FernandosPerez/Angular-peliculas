import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ListadoPeliculasComponent } from "../listado-peliculas/listado-peliculas.component";
import { FiltroPeliculas } from './filtroPelicula';
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-filtro-peliculas',
  imports: [MatButtonModule, MatFormFieldModule, ReactiveFormsModule, MatInputModule, MatSelectModule, MatCheckboxModule, ListadoPeliculasComponent],
  templateUrl: './filtro-peliculas.component.html',
  styleUrl: './filtro-peliculas.component.css'
})
export class FiltroPeliculasComponent implements OnInit {
  ngOnInit(): void {
    this.leerValoresUrl();
    this.buscarPeliculas(this.form.value as FiltroPeliculas);
    this.form.valueChanges.subscribe(valores=>{
      this.peliculas=this.peliculasOriginal;
      this.buscarPeliculas(valores as FiltroPeliculas)
      this.escribirParametrsBusquedaEnUrl(valores as FiltroPeliculas);
    })
  }

  escribirParametrsBusquedaEnUrl(valores:FiltroPeliculas){
    let querySring=[];
    if(valores.titulo){
      querySring.push(`titulo=${encodeURIComponent(valores.titulo)}`)
    }

    if(valores.generoId !== 0){
      querySring.push(`generoId=${valores.generoId}`)
    }

    if(valores.proximosEstrenos){
      querySring.push(`proximosEstrenos=${valores.proximosEstrenos}`)
    }

    if(valores.enCInes){
      querySring.push(`enCines=${valores.enCInes}`)
    }

    this.location.replaceState('peliculas/filtrar',querySring.join('&'));

  }

  leerValoresUrl(){
    this.activatedRoute.queryParams.subscribe((params : any)=>{
      var objeto:any ={};

      if(params.titulo){
        objeto.titulo = params.titulo;
      } 

      if(params.generoId){
        objeto.generoId = Number(params.generoId);
      }

      if(params.proximosEstrenos){
        objeto.proximosEstrenos=params.proximosEstrenos
      }

      if(params.enCines){
        objeto.enCines=params.enCines
      }

      this.form.patchValue(objeto);

    })
  }

  limpiar(){
    this.form.patchValue({
      titulo:'',
      generoId:0,
      proximosEstrenos:false,
      enCines:false
    });
  }

  buscarPeliculas(valores : FiltroPeliculas){

    console.log(valores);
    

    if(valores.titulo){
      this.peliculas = this.peliculas.filter(pelicula => pelicula.titulo.indexOf(valores.titulo) !== -1);
    }

    if(valores.generoId){
      this.peliculas = this.peliculas.filter(pelicula => pelicula.generos.indexOf(valores.generoId) !== -1);
    }

    if(valores.proximosEstrenos){
      this.peliculas = this.peliculas.filter(pelicula => pelicula.proximosEstrenos);
    }

    if(valores.enCInes){
      this.peliculas = this.peliculas.filter(pelicula => pelicula.enCines);
    }
  }

  private formbuilder = inject(FormBuilder);
  private location = inject(Location);
  private activatedRoute = inject(ActivatedRoute);


  form = this.formbuilder.group({
    titulo:"",
    generoId:0,
    proximosEstrenos: false,
    enCines:false
  })

  generos=[
    {id:1,nombre:"Drama"},
    {id:2,nombre:"Acción"},
    {id:3,nombre:"Comedia"}
  ]


  peliculasOriginal=[
    {
    titulo:"Spider-man",
    generos:[1,3],
    fechaLanzamiento : new Date(),
    precio: 1400.99,
    enCines:true,
    proximosEstrenos:false,
    poster:'https://images.fathomevents.com/image/upload/w_400,dpr_2,f_auto,q_auto/v1750976192/Events/2025/1994/SpiderMan_1_1000x1480_FE_Thumbnail.jpg.jpg'
    },
    {
    titulo:"Hellraiser",
    generos:[1],
    fechaLanzamiento : new Date("2016-05-03"),
    precio: 300.99,
    enCines:true,
    proximosEstrenos:false,
    poster:'https://m.media-amazon.com/images/I/81iLehnKBsL._UF894,1000_QL80_.jpg'
    },
    {
    titulo:"007 Skyfall",
    generos:[2,3],
    fechaLanzamiento : new Date("2019-02-23"),
    precio: 3000.75,
    enCines:true,
    proximosEstrenos:false,
    poster:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIkTaT4RIYo34ub48Nho5VBewkouVl2lhvMQ&s'
    },{
    titulo:"Matrix Resurrección",
    generos:[1,3],
    fechaLanzamiento : new Date("2020-12-09"),
    precio: 460,
    enCines:true,
    proximosEstrenos:false,
    poster:'https://m.media-amazon.com/images/I/71I3-ZNLZKL._UF894,1000_QL80_.jpg'
    },{
    titulo:"Sense 8",
    generos:[1,2],
    fechaLanzamiento : new Date("2022-10-03"),
    precio: 12.45,
     enCines:true,
    proximosEstrenos:false,
    poster:'https://m.media-amazon.com/images/M/MV5BMjA4MTEyMzcwMl5BMl5BanBnXkFtZTgwMTIwODczNTM@._V1_.jpg'
    },{
    titulo:"Euforia",
    generos:[3],
    fechaLanzamiento : new Date("2022-06-22"),
    precio: 200,
     enCines:false,
    proximosEstrenos:true,
    poster:'https://images.justwatch.com/poster/306105341/s718/euphoria.jpg'
    },{
    titulo:"Erin Brockovich",
    generos:[2],
    fechaLanzamiento : new Date("2007-11-30"),
    precio: 23,
     enCines:false,
    proximosEstrenos:true,
    poster:'https://m.media-amazon.com/images/S/pv-target-images/4299fbdc0fce0146e5e9dfb8c82c86d99beee81b59fc4ce3e04bc7a0615ef7ec.jpg'
    },{
    titulo:"Valerian",
    generos:[1,2,3],
    fechaLanzamiento : new Date("2022-09-06"),
    precio: 35,
     enCines:false,
    proximosEstrenos:true,
    poster:'https://m.media-amazon.com/images/I/918CG3lYLiL._UF894,1000_QL80_.jpg'
    },{
    titulo:"Alita Battle Angel",
    generos:[1],
    fechaLanzamiento : new Date("2018-03-17"),
    precio: 8.95,
     enCines:false,
    proximosEstrenos:true,
    poster:'https://m.media-amazon.com/images/M/MV5BYmZhZGQzM2MtMWEyZC00YTU1LTk4YTQtMTg3ZjEzM2U1NTkxXkEyXkFqcGc@._V1_.jpg'
    },{
    titulo:"El Amateur",
    generos:[2],
    fechaLanzamiento : new Date("2025-08-12"),
    precio: 70.50,
     enCines:false,
    proximosEstrenos:true,
    poster:'https://m.media-amazon.com/images/M/MV5BYjhkZjM3ZWYtMjUxMS00YzhlLTkxZWYtMzhkMzFhOTQ1NjRkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'
    },{
    titulo:"X-MEN Apocalipsis",
    generos:[3],
    fechaLanzamiento : new Date("2024-02-26"),
    precio: 29.56,
     enCines:false,
    proximosEstrenos:true,
    poster:'https://m.media-amazon.com/images/I/916aPWJEEEL._UF894,1000_QL80_.jpg'
    }
    ];

peliculas=this.peliculasOriginal;

}
