import { Component, Input, ViewChild, viewChild } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTable, MatTableModule } from '@angular/material/table';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { autocompleteActorDTO } from '../actores';

@Component({
  selector: 'app-autocomplete-actores',
  imports: [MatAutocompleteModule,ReactiveFormsModule,MatFormFieldModule,MatIconModule,FormsModule,MatTableModule,MatInputModule,DragDropModule],
  templateUrl: './autocomplete-actores.component.html',
  styleUrl: './autocomplete-actores.component.css'
})
export class AutocompleteActoresComponent {

actorSeleccionado(event: MatAutocompleteSelectedEvent) {
this.actoresSeleccionados.push(event.option.value)
this.control.patchValue('');


if(this.table != undefined){
this.table.renderRows();
}
}
@Input({required:true})
actoresSeleccionados:autocompleteActorDTO[]=[];

control=new FormControl();

actores:autocompleteActorDTO[]=[
  {
    id:1,nombre:"Tom Holland",personaje:"",foto:"https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg/330px-Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg"
  },
  {
    id:2,nombre:"Rata",personaje:"",foto:"https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg/330px-Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg"
  },
  {
    id:1,nombre:"Raton",personaje:"",foto:"https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg/330px-Tom_Holland_during_pro-am_Wentworth_golf_club_2023-2.jpg"
  }
]


columnas=["nombre","imagen","personaje","acciones"];

@ViewChild(MatTable) table !:MatTable<autocompleteActorDTO>;


eliminar(actor:autocompleteActorDTO){
const indice = this.actoresSeleccionados.findIndex(
  (a : autocompleteActorDTO)=> a.id === actor.id
);

this.actoresSeleccionados.splice(indice,1);

this.table.renderRows();
}

finalizarArrastre(event :CdkDragDrop<any[]>){
const indiceprevio = this.actoresSeleccionados.findIndex(actor => actor === event.item.data);

moveItemInArray(this.actoresSeleccionados,indiceprevio,event.currentIndex);

this.table.renderRows();
}

}
