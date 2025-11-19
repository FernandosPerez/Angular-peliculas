import { Component, Input, numberAttribute } from '@angular/core';
import { CineCreacionDTO, cineDTO } from '../cines';
import { FormularioCinesComponent } from "../formulario-cines/formulario-cines.component";

@Component({
  selector: 'app-editar-cine',
  imports: [FormularioCinesComponent],
  templateUrl: './editar-cine.component.html',
  styleUrl: './editar-cine.component.css'
})
export class EditarCineComponent {

   @Input({transform: numberAttribute})
  id!:number;

  cine : cineDTO={id:1,nombre:"Acropolis",latitud:19.698507103522026, longitud:-98.97869134445024}

  guardarCambios(cine:CineCreacionDTO){
    console.log("editar cine",cine);
    
  }
}
