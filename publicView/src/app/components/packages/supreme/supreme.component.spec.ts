import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupremeComponent } from './supreme.component';

describe('SupremeComponent', () => {
  let component: SupremeComponent;
  let fixture: ComponentFixture<SupremeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SupremeComponent]
    });
    fixture = TestBed.createComponent(SupremeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
