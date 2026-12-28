import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DebounceUsageComponent } from './debounce-usage.component';

describe('DebounceUsageComponent', () => {
  let component: DebounceUsageComponent;
  let fixture: ComponentFixture<DebounceUsageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DebounceUsageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DebounceUsageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
