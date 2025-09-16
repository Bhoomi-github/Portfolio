import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelHospitalityComponent } from './travel-hospitality.component';

describe('TravelHospitalityComponent', () => {
  let component: TravelHospitalityComponent;
  let fixture: ComponentFixture<TravelHospitalityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TravelHospitalityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TravelHospitalityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
