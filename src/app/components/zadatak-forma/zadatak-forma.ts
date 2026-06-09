import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ZadatakService } from '../../services/zadatak-service';
import { Zadatak } from '../../../model/Zadatak';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-zadatak-forma',
  imports: [ReactiveFormsModule],
  templateUrl: './zadatak-forma.html',
  styleUrl: './zadatak-forma.css',
})
export class ZadatakForma implements OnChanges{
  @Input()
  projekatId! : number; // Non-null accertion operator (operator tvrdnje da vrednost nije null ili undefined)
  zadaciService = inject(ZadatakService);

  @Input()
  zadatakZaIzmenu : Zadatak|null = null;

  forma = new FormGroup({
    id : new FormControl<number | null>(null),
    projekatId : new FormControl(),
    opis : new FormControl(),
    status : new FormControl(1),
    prioritet : new FormControl(1)
  })

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['zadatakZaIzmenu'] && this.zadatakZaIzmenu){
      this.forma.patchValue(this.zadatakZaIzmenu);
    }
  }
  

  @Output()
  naZapis = new EventEmitter<void>();

  snackBar = inject(MatSnackBar);

  onZapisi(){
    const {id, opis, status, prioritet} = this.forma.value;

    const podaci : Zadatak ={
      opis : opis!,
      projekatId : Number(this.projekatId), 
      status : Number(status),
      prioritet : Number(prioritet)
    } as Zadatak;

    if(this.zadatakZaIzmenu) {
      podaci.id = Number(id);
      this.zadaciService.put(podaci).subscribe(() => {
        this.forma.reset();
        this.naZapis.emit();
        this.snackBar.open('Zadatak je uspesno azuriran!', 'Zatvori', {duration : 3000, horizontalPosition : 'center', verticalPosition : 'top'});
      });
    } else {
       this.zadaciService.post(podaci).subscribe(() => {
        this.forma.reset();
        this.naZapis.emit();
        this.snackBar.open('Zadatak je uspesno dodat!', 'Zatvori', {duration : 3000, horizontalPosition : 'center', verticalPosition : 'top'});
      });
    }
  }

}
