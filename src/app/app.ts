import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Projekat } from '../model/Projekat';
import { ProjekatService } from './services/projekat-service';
import { ProjekatTabela } from './components/projekat-tabela/projekat-tabela';
import { LoginService } from './services/login-service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{
  protected readonly title = signal('projekat');

  loginService = inject(LoginService);

  router = inject(Router);

  snackBar = inject(MatSnackBar);
 
  odjaviSe(){
    this.loginService.logout();
    this.router.navigate(['/login']);
    this.snackBar.open('Uspesno ste odjavljeni!', 'Zatvori', {duration : 3000, horizontalPosition : 'center', verticalPosition : 'top'});
  }
}
