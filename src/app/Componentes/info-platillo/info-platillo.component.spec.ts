import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoPlatilloComponent } from './info-platillo.component';

describe('InfoPlatilloComponent', () => {
  let component: InfoPlatilloComponent;
  let fixture: ComponentFixture<InfoPlatilloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoPlatilloComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoPlatilloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
