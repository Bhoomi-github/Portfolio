import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetailEcommerceComponent } from './retail-ecommerce.component';

describe('RetailEcommerceComponent', () => {
  let component: RetailEcommerceComponent;
  let fixture: ComponentFixture<RetailEcommerceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RetailEcommerceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RetailEcommerceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
