import { TestBed } from '@angular/core/testing';

import { UsersConsults } from './users-consults';

describe('UsersConsults', () => {
  let service: UsersConsults;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UsersConsults);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
