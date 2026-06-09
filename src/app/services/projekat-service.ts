import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Projekat } from '../../model/Projekat';

@Injectable({
  providedIn: 'root',
})
export class ProjekatService {

  private http = inject(HttpClient);

  getAll(){
    return this.http.get<Projekat[]>(`http://localhost:3000/projekti`);
  }

  getById(id : number){
    return this.http.get<Projekat>(`http://localhost:3000/projekti/${id}`);
  }

}
