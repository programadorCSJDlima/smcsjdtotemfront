import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { GlobalService } from '../services/global.service';

export const validarTokenGuard: CanActivateFn = (route, state) => {

  const global_$ = inject(GlobalService);
  const router_$ = inject(Router);

  if (typeof window !== 'undefined') {
    if(localStorage.getItem('token_csjd_totem') && localStorage.getItem('username_csjd_totem')){
      const token:string = localStorage.getItem('token_csjd_totem')!;
      const decodedToken: any = jwtDecode(token);
      const expDate = decodedToken.exp * 1000; // El tiempo de expiración es en segundos
      const currentDate = new Date().getTime(); // Tiempo actual en milisegundos
      
      if(expDate > currentDate){
        return true;
      }
      else{
        localStorage.clear();
        global_$.fromRuta.set(state.url);
        return router_$.createUrlTree(['auth']);
      }
      
    }else{
      localStorage.clear();
      global_$.fromRuta.set(state.url);
      return router_$.createUrlTree(['auth']);
    }
  }else{
    return false;
  }
};
