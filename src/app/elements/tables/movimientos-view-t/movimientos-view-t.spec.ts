import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovimientosViewT } from './movimientos-view-t';

describe('MovimientosViewT', () => {
  let component: MovimientosViewT;
  let fixture: ComponentFixture<MovimientosViewT>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovimientosViewT]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovimientosViewT);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
