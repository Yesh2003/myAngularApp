import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObservableobjectsComponent } from './observableobjects.component';

describe('ObservableobjectsComponent', () => {
  let component: ObservableobjectsComponent;
  let fixture: ComponentFixture<ObservableobjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ObservableobjectsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ObservableobjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
