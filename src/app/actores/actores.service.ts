import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { ActorCreacionDTO, ActorDTO } from './actores';
import { PaignacionDTO } from '../compartidos/modelos/PaginacionDTO';
import { Observable } from 'rxjs';
import { construirQueryParams } from '../compartidos/funciones/construirQueryParams';
import { IServicioCRUD } from '../compartidos/interfaces/IServicioCRUD';

@Injectable({
  providedIn: 'root'
})
export class ActoresService implements IServicioCRUD<ActorDTO,ActorCreacionDTO> {

  private http = inject(HttpClient)
  private urlBase = environment.api +'/actores';

  public obtenerPorId(id : number): Observable<ActorDTO>{
    return this.http.get<ActorDTO>(`${this.urlBase}/${id}`)
  }

  public actualizar(id:number,actor : ActorCreacionDTO){
    const formData = this.construirFormData(actor)
    return this.http.put(`${this.urlBase}/${id}`,formData)
  }

  public obtenerPaginado(paginacion: PaignacionDTO) : Observable<HttpResponse<ActorDTO[]>>{
    let queryParams = construirQueryParams(paginacion);
    return this.http.get<ActorDTO[]>(this.urlBase,{params:queryParams,observe:'response'})
  }

  public Crear(actor:ActorCreacionDTO): Observable<any>{
    const formData = this.construirFormData(actor)
    return this.http.post(this.urlBase,formData)
  }

  public Borrar(id:number){
    return this.http.delete((`${this.urlBase}/${id}`))
  }

  private construirFormData(actor: ActorCreacionDTO): FormData{
    const formData = new FormData();
    
    formData.append("nombre",actor.nombre)
    formData.append("fechaNacimiento",actor.fechaNacimiento.toISOString().split("T")[0])

    if(actor.foto){
      formData.append("foto",actor.foto)
    }
    return formData
  }
}
