import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlatilloAleatorioComponent } from './platillo-aleatorio.component';

describe('PlatilloAleatorioComponent', () => {
  let component: PlatilloAleatorioComponent;
  let fixture: ComponentFixture<PlatilloAleatorioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlatilloAleatorioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlatilloAleatorioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
