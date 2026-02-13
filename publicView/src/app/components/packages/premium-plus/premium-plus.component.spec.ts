import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumPlusComponent } from './premium-plus.component';

describe('PremiumPlusComponent', () => {
  let component: PremiumPlusComponent;
  let fixture: ComponentFixture<PremiumPlusComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PremiumPlusComponent]
    });
    fixture = TestBed.createComponent(PremiumPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
