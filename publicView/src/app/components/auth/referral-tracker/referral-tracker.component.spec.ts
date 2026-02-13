import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReferralTrackerComponent } from './referral-tracker.component';

describe('ReferralTrackerComponent', () => {
  let component: ReferralTrackerComponent;
  let fixture: ComponentFixture<ReferralTrackerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReferralTrackerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ReferralTrackerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
