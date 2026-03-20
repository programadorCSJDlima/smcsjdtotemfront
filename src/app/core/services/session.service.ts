import { Injectable, signal } from '@angular/core';
import { Permiso, usuarioValido } from '../interfaces/models/secsjd/auth/Usuario';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  public usuarioSession = signal<usuarioValido|undefined>(undefined);


  isSesionIni():boolean{
    if(localStorage.getItem('totem_username_csjd')){
      return true;
    }
    else{
      return false;
    }
  }

  hasPermission(roles:string[]):boolean{
    let havePermission = false;
    if(this.usuarioSession()){
      let allPermisosFromUser = this.anyPermissions();
      for(let i = 0; i < allPermisosFromUser.length; i++){
        if(roles.includes(allPermisosFromUser[i].permiso)){
          havePermission = true;
          break;
        }
      }
    }
    return havePermission;
  }

  anyPermissions():Permiso[]{
    let permisos: Permiso[] = [];
    if(this.usuarioSession()){
      this.usuarioSession()?.roles.forEach( rol => {
        rol.permisos.forEach( perm => {
          permisos.push(perm);
        })
      })
    }
    return permisos;
  }
  
}