import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { GlobalService } from '../services/global.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  //const cookies_$ = inject(CookieService);
  let global_$ = inject(GlobalService);
  let isPrivate:boolean = true;
  let cloneRequest = req;

  global_$.rutasApiPublicas.forEach( ruta => {
    if(cloneRequest.url == ruta){
      isPrivate = false;
    }
  });

  if(localStorage.getItem('token_csjd_totem') && isPrivate){
    cloneRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${localStorage.getItem('token_csjd_totem')}`,
      }
    });
  }

  return next(cloneRequest);
};
