import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { RehabilitacionService } from '../../../modulos/totem-citas/rehabilitacion/rehabilitacion.service';

export const fechaGuard: CanActivateFn = (route, state) => {

  const rehabilitacion_$ = inject(RehabilitacionService);
  const router = inject(Router);

  if(rehabilitacion_$.getPaciente() && rehabilitacion_$.getServicio()){
    return true;
  }
  else{
    return router.createUrlTree(['/totem-citas/rehabilitacio/profecional']);
  }
};
