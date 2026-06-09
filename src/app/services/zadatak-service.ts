import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Zadatak } from '../../model/Zadatak';

@Injectable({
  providedIn: 'root',
})
export class ZadatakService {

  private http = inject(HttpClient);

  getAll(){
    return this.http.get<Zadatak[]>(`http://localhost:3000/zadaci`);
  }

  getById(id : number){
    return this.http.get<Zadatak>(`http://localhost:3000/zadaci/${id}`);
  }

  post(zadatak : Zadatak){
    return this.http.post<Zadatak>(`http://localhost:3000/zadaci`, zadatak);
  }

  put(zadatak : Zadatak){
    return this.http.put<Zadatak>(`http://localhost:3000/zadaci/${zadatak.id}`, zadatak);
  }

  delete(id : number){
    return this.http.delete(`http://localhost:3000/zadaci/${id}`);
  }

  getZadaciByProjekatId(projekatId: number){
    return this.http.get<Zadatak[]>(`http://localhost:3000/zadaci?projekatId=${projekatId}`);
  }
  
}
