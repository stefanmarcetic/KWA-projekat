import { Component, inject, Input, input, OnInit, signal } from '@angular/core';
import { Projekat } from '../../../model/Projekat';
import { ProjekatService } from '../../services/projekat-service';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-projekat-tabela',
  imports: [RouterLink, MatCardModule, MatListModule, MatDividerModule],
  templateUrl: './projekat-tabela.html',
  styleUrl: './projekat-tabela.css',
})
export class ProjekatTabela implements OnInit{

  projekti = signal<Projekat[]>([]);
  projekatService = inject(ProjekatService);

  ngOnInit(): void {
    this.ucitajProjekte();
  }

  ucitajProjekte(){
    this.projekatService.getAll().subscribe(data=>{
      this.projekti.set(data);
    })
  }
}
