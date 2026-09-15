import { TestBed } from '@angular/core/testing';

import { Emailapi } from './emailapi';

describe('Emailapi', () => {
  let service: Emailapi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Emailapi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
