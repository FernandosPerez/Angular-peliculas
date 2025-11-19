import { inject, Injectable } from '@angular/core';
import { GeneroCreacionDTO, GeneroDTO } from './generos';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PaignacionDTO } from '../compartidos/modelos/PaginacionDTO';
import { construirQueryParams } from '../compartidos/funciones/construirQueryParams';
import { IServicioCRUD } from '../compartidos/interfaces/IServicioCRUD';

@Injectable({
  providedIn: 'root'
})
export class GenerosService implements IServicioCRUD<GeneroDTO,GeneroCreacionDTO>{

  private http = inject(HttpClient)
  private urlbase = environment.api+"/generos"

  constructor() { }

  public obtenerPaginado(paginacion : PaignacionDTO): Observable<HttpResponse< GeneroDTO[]>>{
    // return[{id:1,nombre:"Drama"}];
    let queryParams = construirQueryParams(paginacion)
    return this.http.get<GeneroDTO[]>(this.urlbase,{params:queryParams,observe:'response'})
  }

  public obtenerPorId(id : number): Observable<GeneroDTO>{
    return this.http.get<GeneroDTO>(`${this.urlbase}/${id}`)
  }

    public actualizar(id : number, genero : GeneroCreacionDTO): Observable<any>{
    return this.http.put(`${this.urlbase}/${id}`,genero)
  }

  public Crear(genero : GeneroCreacionDTO): Observable<any>{
    return this.http.post(this.urlbase,genero)
  }

  public Borrar(id : number): Observable<any>{
    return this.http.delete(`${this.urlbase}/${id}`)
  }
}
