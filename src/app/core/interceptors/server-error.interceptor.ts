import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { GlobalService } from '../services/global.service';
import { UserService } from '../services/secsjd/auth/user.service';
import { catchError, throwError } from 'rxjs';

export const serverErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const global_$ = inject(GlobalService);
  const usuario_$ = inject(UserService);

  return next(req).pipe(catchError((error:HttpErrorResponse) => {
    
    let errorMsg = '';

    //Este if verifica que la consulta a la Api sea para validar un token
    
      if(localStorage.getItem('token_csjd_totem')){
        if(error.status === 403){
          if(usuario_$.Validando === true){
            localStorage.clear();
            usuario_$.Validando = false;
            location.href = `${global_$.direccionThis}/auth`;
          }else{
            usuario_$.validarToken().subscribe((res)=>{
              if(res){
                usuario_$.Validando = false;
              }
            });
          }
        }
      }
    
    // Este if cambia el mensaje del error
    if(error.error instanceof ErrorEvent){
      errorMsg = 'Message: '+error.status;
    }else{
      errorMsg = 'Text:'+error.statusText+` Code: ${error.status} Message: ${error.message}`;
    };
    return throwError(()=> errorMsg);
  }));
};
