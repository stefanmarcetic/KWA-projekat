import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { map, tap } from 'rxjs';
import { Korisnik } from '../../model/Korisnik';

@Injectable({
  providedIn: 'root',
})
export class LoginService {

  private http = inject(HttpClient);
  
  trenutniKorisnik = signal<Korisnik|null>(
    JSON.parse(localStorage.getItem('user') || 'null')
  );



  login(username: string, password: string) {
    return this.http.get<Korisnik[]>(`http://localhost:3000/korisnici`).pipe(
      map(users => users.find(u => u.username === username && u.password === password)),
        tap(user => {
        if (user) {
          this.trenutniKorisnik.set(user);
          localStorage.setItem('user', JSON.stringify(user));
        }else{
          this.trenutniKorisnik.set(null);
        }
      })
    );
  }

  logout(){
    this.trenutniKorisnik.set(null);
    localStorage.removeItem('user');
  }


}
