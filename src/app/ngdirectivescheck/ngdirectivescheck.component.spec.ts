import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgdirectivescheckComponent } from './ngdirectivescheck.component';

describe('NgdirectivescheckComponent', () => {
  let component: NgdirectivescheckComponent;
  let fixture: ComponentFixture<NgdirectivescheckComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NgdirectivescheckComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NgdirectivescheckComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
