import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { RehabilitacionService } from '../../../modulos/totem-citas/rehabilitacion/rehabilitacion.service';

export const ticketGuard: CanActivateFn = (route, state) => {
  
    const rehabilitacion_$ = inject(RehabilitacionService);
    const router_$ = inject(Router);
  
    if(rehabilitacion_$.getTicket() != undefined){
      return true;
    }
  
    return router_$.createUrlTree(['totem-citas/rehabilitacion/dni']);
};
