import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopularCarsSectionComponent } from './popular-cars-section.component';

describe('PopularCarsSectionComponent', () => {
  let component: PopularCarsSectionComponent;
  let fixture: ComponentFixture<PopularCarsSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopularCarsSectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PopularCarsSectionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
