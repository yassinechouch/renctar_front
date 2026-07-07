import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbordOverviewComponent } from './dashbord-overview.component';

describe('DashbordOverviewComponent', () => {
  let component: DashbordOverviewComponent;
  let fixture: ComponentFixture<DashbordOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbordOverviewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DashbordOverviewComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
