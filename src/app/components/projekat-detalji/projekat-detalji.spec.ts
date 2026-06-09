import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjekatDetalji } from './projekat-detalji';

describe('ProjekatDetalji', () => {
  let component: ProjekatDetalji;
  let fixture: ComponentFixture<ProjekatDetalji>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjekatDetalji],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjekatDetalji);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
