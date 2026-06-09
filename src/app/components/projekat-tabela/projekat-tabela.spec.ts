import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjekatTabela } from './projekat-tabela';

describe('ProjekatTabela', () => {
  let component: ProjekatTabela;
  let fixture: ComponentFixture<ProjekatTabela>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjekatTabela],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjekatTabela);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
