import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QualityAsuranceComponent } from './quality-asurance.component';

describe('QualityAsuranceComponent', () => {
  let component: QualityAsuranceComponent;
  let fixture: ComponentFixture<QualityAsuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QualityAsuranceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QualityAsuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
