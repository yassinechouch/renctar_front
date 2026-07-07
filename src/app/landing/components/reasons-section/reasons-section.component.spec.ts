import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReasonsSectionComponent } from './reasons-section.component';

describe('ReasonsSectionComponent', () => {
  let component: ReasonsSectionComponent;
  let fixture: ComponentFixture<ReasonsSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReasonsSectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ReasonsSectionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
