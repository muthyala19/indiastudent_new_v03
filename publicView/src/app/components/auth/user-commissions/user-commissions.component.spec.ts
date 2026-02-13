import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCommissionsComponent } from './user-commissions.component';

describe('UserCommissionsComponent', () => {
  let component: UserCommissionsComponent;
  let fixture: ComponentFixture<UserCommissionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserCommissionsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserCommissionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
