import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { fechaGuard } from './fecha.guard';

describe('fechaGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => fechaGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
