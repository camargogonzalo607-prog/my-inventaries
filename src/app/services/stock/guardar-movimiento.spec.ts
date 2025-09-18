import { TestBed } from '@angular/core/testing';

import { GuardarMovimiento } from './guardar-movimiento';

describe('GuardarMovimiento', () => {
  let service: GuardarMovimiento;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GuardarMovimiento);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
