import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router_$ = inject(Router);

  if(typeof window !== 'undefined'){
    if(localStorage.getItem('token_csjd_totem') && localStorage.getItem('username_csjd_totem')){
      return router_$.createUrlTree(['/totem-citas/rehabilitacion']);
    }else{
      return true;
    }
  }else{
    return true;
  }
};
