import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MockPaymentComponent } from './mock-payment.component';

describe('MockPaymentComponent', () => {
  let component: MockPaymentComponent;
  let fixture: ComponentFixture<MockPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MockPaymentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MockPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
