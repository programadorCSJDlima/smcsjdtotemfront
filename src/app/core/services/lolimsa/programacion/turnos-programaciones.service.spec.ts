import { TestBed } from '@angular/core/testing';

import { TurnosProgramacionesService } from './turnos-programaciones.service';

describe('TurnosProgramacionesService', () => {
  let service: TurnosProgramacionesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TurnosProgramacionesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
