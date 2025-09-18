import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuV } from './menu-v';

describe('MenuV', () => {
  let component: MenuV;
  let fixture: ComponentFixture<MenuV>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuV]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuV);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
