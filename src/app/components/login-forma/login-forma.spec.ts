import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginForma } from './login-forma';

describe('LoginForma', () => {
  let component: LoginForma;
  let fixture: ComponentFixture<LoginForma>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginForma],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginForma);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
