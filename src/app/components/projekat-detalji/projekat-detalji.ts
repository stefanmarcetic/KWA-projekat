import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { ProjekatService } from '../../services/projekat-service';
import { ActivatedRoute } from '@angular/router';
import { Projekat } from '../../../model/Projekat';
import { ZadatakTabela } from '../zadatak-tabela/zadatak-tabela';
import { Zadatak } from '../../../model/Zadatak';
import { ZadatakForma } from '../zadatak-forma/zadatak-forma';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-projekat-detalji',
  imports: [ZadatakTabela, MatCardModule],
  templateUrl: './projekat-detalji.html',
  styleUrl: './projekat-detalji.css',
})
export class ProjekatDetalji implements OnInit{

  projekatService = inject(ProjekatService);
  activatedRoute = inject(ActivatedRoute);
  projekat = signal<Projekat | null>(null);

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.params['id']; // dobavljanje id-ja iz rute
    this.projekatService.getById(id).subscribe(data =>{
      this.projekat.set(data);
    })
  }

}
