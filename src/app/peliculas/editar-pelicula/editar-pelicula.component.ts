import { Component, Input, numberAttribute } from '@angular/core';
import { PeliculaCreacionDTO, PeliculaDTO } from '../peliculas';
import { FormularioPeliculasComponent } from "../formulario-peliculas/formulario-peliculas.component";
import { SelectorMultipleDTO } from '../../compartidos/componentes/selector-multiple/SelectorMultipleModelo';
import { autocompleteActorDTO } from '../../actores/actores';

@Component({
  selector: 'app-editar-pelicula',
  imports: [FormularioPeliculasComponent],
  templateUrl: './editar-pelicula.component.html',
  styleUrl: './editar-pelicula.component.css'
})
export class EditarPeliculaComponent {

   @Input({transform: numberAttribute})
  id!:number;

  pelicula : PeliculaDTO={
    id:12,
    titulo:"Spiderman",
    trailer:'ABC',
    fechaLanzamiento: new Date('2018-07-05'),
    poster:"https://images.fathomevents.com/image/upload/w_400,dpr_2,f_auto,q_auto/v1750976192/Events/2025/1994/SpiderMan_1_1000x1480_FE_Thumbnail.jpg.jpg"
  }

  generosSeleccionados: SelectorMultipleDTO[]=[ 
    {llave:2,valor:"Accion"}
  ];


    generosNoSeleccionados: SelectorMultipleDTO[]=[
      {llave:1,valor:"Drama"},
     
      {llave:3,valor:"Comedia"}
    ];
  

    cinesSeleccionados: SelectorMultipleDTO[]=[
      {llave:1,valor:"Aora Mall"}
    ];
  cinesNoSeleccionados: SelectorMultipleDTO[]=[
    
    {llave:2,valor:"Blue Mall"},
    {llave:3,valor:"Avropolis"}
  ];

  guardarCambios(pelicula : PeliculaCreacionDTO){
    console.log('Se edito la pelicula',pelicula);
    
  }

  actoresSeleccionados: autocompleteActorDTO[]=[{
    id:2,nombre:"Rata",personaje:"forrest gump",foto:"https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg/330px-Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg"

  }]
}
