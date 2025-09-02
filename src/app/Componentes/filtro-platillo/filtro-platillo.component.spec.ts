import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltroPlatilloComponent } from './filtro-platillo.component';

describe('FiltroPlatilloComponent', () => {
  let component: FiltroPlatilloComponent;
  let fixture: ComponentFixture<FiltroPlatilloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltroPlatilloComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltroPlatilloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
