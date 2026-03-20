import { TestBed } from '@angular/core/testing';

import { RehabilitacionService } from './rehabilitacion.service';

describe('RehabilitacionService', () => {
  let service: RehabilitacionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RehabilitacionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
