import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { profecionalGuard } from './profecional.guard';

describe('profecionalGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => profecionalGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
