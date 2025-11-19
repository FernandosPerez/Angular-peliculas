import { AfterViewInit, Component, ComponentRef, inject, Input, ViewChild, ViewContainerRef } from '@angular/core';
import { SERVICIO_CRUD_TOKEN } from '../proveedores/proveedores';
import { IServicioCRUD } from '../../interfaces/IServicioCRUD';
import { extraerErrores } from '../../funciones/extraerErrores';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { MostrarErroresComponent } from '../mostrar-errores/mostrar-errores.component';

@Component({
  selector: 'app-crear-entidad',
  imports: [MatButtonModule, MatFormFieldModule, ReactiveFormsModule, MatInputModule,MostrarErroresComponent],
  templateUrl: './crear-entidad.component.html',
  styleUrl: './crear-entidad.component.css'
})
export class CrearEntidadComponent<TDTO,TCREACIONDTO> implements AfterViewInit{
  ngAfterViewInit(): void {
    this.componentRef= this.contenedorFormulario.createComponent(this.formulario)
    this.componentRef.instance.posteoFormulario.subscribe((entidad:any)=>{
      this.guardarCambios(entidad)
    })
  }
@Input({required:true})
titulo!:string

@Input({required:true})
rutaIndice!:string

@Input({required:true})
formulario:any

errores: string[]=[];

 

servicioCRUD = inject(SERVICIO_CRUD_TOKEN) as IServicioCRUD<TDTO,TCREACIONDTO>
private router = inject(Router);

private componentRef!: ComponentRef<any>


@ViewChild('contenedorFormulario',{read:ViewContainerRef})
contenedorFormulario!:ViewContainerRef


 guardarCambios(entidad : TCREACIONDTO){
  // this.router.navigate(['/generos']);
  //console.log(this.form.value);
  //console.log('Creando el genero',genero);
  this.servicioCRUD.Crear(entidad).subscribe({
    next:()=>{

      // Swal.fire("Exito",`Se creo el genero: ${genero.nombre}`,"success")

      this.router.navigate([this.rutaIndice]);
    },
    error: err=>{
      const errores = extraerErrores(err);
      this.errores=errores;
    }
  })
  }
}
