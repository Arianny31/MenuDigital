import { TestBed } from '@angular/core/testing';

import { PlatilloInfoService } from './platillo-info.service';

describe('PlatilloInfoService', () => {
  let service: PlatilloInfoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlatilloInfoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
