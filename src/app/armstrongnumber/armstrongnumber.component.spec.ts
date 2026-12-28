import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArmstrongnumberComponent } from './armstrongnumber.component';

describe('ArmstrongnumberComponent', () => {
  let component: ArmstrongnumberComponent;
  let fixture: ComponentFixture<ArmstrongnumberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ArmstrongnumberComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ArmstrongnumberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
