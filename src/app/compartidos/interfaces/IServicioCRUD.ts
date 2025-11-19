import { HttpResponse } from "@angular/common/http";
import { Observable } from "rxjs";
import { PaignacionDTO } from "../modelos/PaginacionDTO";

export interface IServicioCRUD<TDTO,TCreacionDTO>{
    obtenerPaginado(paginacion : PaignacionDTO): Observable<HttpResponse< TDTO[]>>
    obtenerPorId(id : number): Observable<TDTO>
    actualizar(id : number, entidad : TCreacionDTO): Observable<any>
    Crear(entidad : TCreacionDTO): Observable<any>
    Borrar(id : number): Observable<any>
}