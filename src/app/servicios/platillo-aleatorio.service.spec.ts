import { TestBed } from '@angular/core/testing';

import { PlatilloAleatorioService } from './platillo-aleatorio.service';

describe('PlatilloAleatorioService', () => {
  let service: PlatilloAleatorioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlatilloAleatorioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
