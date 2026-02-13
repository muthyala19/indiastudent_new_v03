import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FranchiseRegComponent } from './franchise-reg.component';

describe('FranchiseRegComponent', () => {
  let component: FranchiseRegComponent;
  let fixture: ComponentFixture<FranchiseRegComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FranchiseRegComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FranchiseRegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
