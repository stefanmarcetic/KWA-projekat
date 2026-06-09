import { Component, inject, input, Input, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';
import { Zadatak } from '../../../model/Zadatak';
import { ZadatakService } from '../../services/zadatak-service';
import { ZadatakForma } from '../zadatak-forma/zadatak-forma';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-zadatak-tabela',
  imports: [ZadatakForma, CommonModule],
  templateUrl: './zadatak-tabela.html',
  styleUrl: './zadatak-tabela.css',
})
export class ZadatakTabela implements OnInit, OnChanges{

  @Input()
  projekatId?: number;

  zadaciService = inject(ZadatakService);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['projekatId'] && this.projekatId){
      this.ucitajZadatkePoProjektu(this.projekatId);
    }
  }

  ngOnInit(): void {
    if(this.projekatId){
      this.ucitajZadatkePoProjektu(this.projekatId);
    }else{
      this.ucitajZadatke();
    }
  }

  //-----------GET ALL-----------
  ucitajZadatke(){
    this.zadaciService.getAll().subscribe(data=>{
      this.sviZadaci.set(data);
      this.prikazaniZadaci.set(data);
    })
  }

  ucitajZadatkePoProjektu(id : number){
    this.zadaciService.getZadaciByProjekatId(id).subscribe(data=>{
      this.sviZadaci.set(data);       
      this.prikazaniZadaci.set(data);  
    })
  }


  //-----------PRIKAZ PRIORITETA I STATUSA KAO STRING-A UMESTO BROJEVA------------
  getStatusNaziv(status : number) : string{
    switch(status){
      case 1: return 'Novo';
      case 2: return 'U toku';
      case 3: return 'Zavrseno';
      default : return 'Nepoznato';
    }
  }

  getPrioritetNaziv(prioritet : number) : string{
    switch(prioritet){
      case 1: return 'Nizak';
      case 2: return 'Srednji';
      case 3: return 'Visok';
      default : return 'Nepoznato';
    }
  }

  //-----------DELETE------------
  snackBar = inject(MatSnackBar)

  obrisiZadatak(id : number | undefined|null){
    if(id && confirm("Da li ste sigurni da zelite da obrisete zadatak?")){
      this.zadaciService.delete(id).subscribe(data =>{
        this.snackBar.open("Zadatak je uspesno obrisan!", "Zatvori", {duration : 3000, horizontalPosition : 'center', verticalPosition : 'top'})

        if(this.projekatId){
          this.ucitajZadatkePoProjektu(this.projekatId);
        }
      })
    } 
  }


  //-----------SIGNAL ZA PRIKAZIVANJE FORME------------
  prikaziFormu = signal(false);
  
  //-----------UPDATE------------
  zadatakZaIzmenu = signal<Zadatak|null>(null);

  izaberiZaIzmenu(z : Zadatak){
    this.zadatakZaIzmenu.set(z);
    this.prikaziFormu.set(true);
  }


  //-----------SORTIRANJE------------
  sortAscPrioritet() {
    const sorted = [...this.sviZadaci()]
                  .sort((a,b) => a.prioritet - b.prioritet);
    this.prikazaniZadaci.set(sorted);
  }

  sortDescPrioritet(){
    const sorted = [...this.sviZadaci()]
                  .sort((a,b) => b.prioritet - a.prioritet);

    this.prikazaniZadaci.set(sorted);
  }

  sortAscStatus() {
    const sorted = [...this.sviZadaci()]
                  .sort((a,b) => a.status - b.status);
    this.prikazaniZadaci.set(sorted);
  }

  sortDescStatus(){
    const sorted = [...this.sviZadaci()]
                  .sort((a,b) => b.status - a.status);

    this.prikazaniZadaci.set(sorted);
  }


  //-----------FILTRIRANJE------------
  sviZadaci = signal<Zadatak[]>([]);

  prikazaniZadaci = signal<Zadatak[]>([]);

  filtrirajPoStatusu(status : number|null){
    if(status === null){
      this.prikazaniZadaci.set(this.sviZadaci());
    }else{
      const filtrirani = this.sviZadaci().filter(z => z.status === status);
      this.prikazaniZadaci.set(filtrirani);
    }
  }

  onFilterChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  if (value === 'all') {
    this.filtrirajPoStatusu(null);
  } else {
      this.filtrirajPoStatusu(Number(value));
    }
  }


}
