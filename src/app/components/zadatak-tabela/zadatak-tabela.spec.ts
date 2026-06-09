import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZadatakTabela } from './zadatak-tabela';

describe('ZadatakTabela', () => {
  let component: ZadatakTabela;
  let fixture: ComponentFixture<ZadatakTabela>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZadatakTabela],
    }).compileComponents();

    fixture = TestBed.createComponent(ZadatakTabela);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
