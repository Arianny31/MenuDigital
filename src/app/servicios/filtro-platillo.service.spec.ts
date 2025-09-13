import { TestBed } from '@angular/core/testing';

import { FiltroPlatilloService } from './filtro-platillo.service';

describe('FiltroPlatilloService', () => {
  let service: FiltroPlatilloService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FiltroPlatilloService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
