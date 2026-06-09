import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../services/login-service';
import { Router } from '@angular/router';
import { minLength, required } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login-forma',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login-forma.html',
  styleUrl: './login-forma.css',
})
export class LoginForma {

  forma = new FormGroup({
    username : new FormControl('', [Validators.required, Validators.minLength(3)]),
    password : new FormControl('', [Validators.required, Validators.minLength(3)])
  });


  private loginService = inject(LoginService);
  private router = inject(Router);
  greska = signal<string | null>(null);

  snackBar = inject(MatSnackBar);

  onPrijaviSe(){
    if(this.forma.valid){
      const username = this.forma.value.username!;
      const password = this.forma.value.password!;

      this.loginService.login(username, password).subscribe(users =>{
        console.log("Odgovor servera: " ,users);
        if(users){
          this.router.navigate(['/projekti']);
          this.snackBar.open('Uspesno ste se ulogovali!', 'Zatvori', {duration : 3000, horizontalPosition : 'center', verticalPosition : 'top'});

        }else{
          this.greska.set("Pogresno korisnicko ime ili lozinka.")
          this.forma.reset();
        }
      })
    }
  }


}
