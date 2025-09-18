import { TestBed } from '@angular/core/testing';

import { StockConsult } from './stock-consult';

describe('StockConsult', () => {
  let service: StockConsult;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StockConsult);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
