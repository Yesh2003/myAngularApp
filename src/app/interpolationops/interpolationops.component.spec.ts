import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterpolationopsComponent } from './interpolationops.component';

describe('InterpolationopsComponent', () => {
  let component: InterpolationopsComponent;
  let fixture: ComponentFixture<InterpolationopsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InterpolationopsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InterpolationopsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
