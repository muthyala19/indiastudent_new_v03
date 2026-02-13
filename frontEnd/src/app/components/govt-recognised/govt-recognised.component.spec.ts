import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GovtRecognisedComponent } from './govt-recognised.component';

describe('GovtRecognisedComponent', () => {
  let component: GovtRecognisedComponent;
  let fixture: ComponentFixture<GovtRecognisedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GovtRecognisedComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GovtRecognisedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
