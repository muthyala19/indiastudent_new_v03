import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DistributionRightsComponent } from './distribution-rights.component';

describe('DistributionRightsComponent', () => {
  let component: DistributionRightsComponent;
  let fixture: ComponentFixture<DistributionRightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DistributionRightsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DistributionRightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
