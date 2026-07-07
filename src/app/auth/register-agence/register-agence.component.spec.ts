import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterAgenceComponent } from './register-agence.component';

describe('RegisterAgenceComponent', () => {
  let component: RegisterAgenceComponent;
  let fixture: ComponentFixture<RegisterAgenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterAgenceComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterAgenceComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
