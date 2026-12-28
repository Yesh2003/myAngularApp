import { TestBed } from '@angular/core/testing';

import { TestingservicesService } from './testingservices.service';

describe('TestingservicesService', () => {
  let service: TestingservicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TestingservicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
