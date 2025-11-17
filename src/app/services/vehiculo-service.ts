import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Vehiculo} from '../model/vehiculo';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VehiculoService {
  private httpClient: HttpClient = inject(HttpClient);
  private apiUrl = '/api';
  constructor() {}
  registrar(vehiculo: Vehiculo): Observable<Vehiculo> {
    console.log(vehiculo);
    return this.httpClient.post<Vehiculo>(`${this.apiUrl}/vehiculo`, vehiculo);
  }
  listar(): Observable<Vehiculo[]> {
    return this.httpClient.get<Vehiculo[]>(`${this.apiUrl}/vehiculos`);
  }
  eliminar(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.apiUrl}/vehiculos/${id}`);
  }
}
