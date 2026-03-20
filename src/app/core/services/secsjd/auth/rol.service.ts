import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { GlobalService } from '../../global.service';
import { AlterRol, Permiso, Rol, RolPageable } from '../../../interfaces/models/secsjd/auth/Usuario';

@Injectable({
  providedIn: 'root'
})
export class RolService {

  
  private http_$ = inject(HttpClient);
  private global_$ = inject(GlobalService);

  private direccionApi = this.global_$.direccionApi.api_secsjd;

  constructor() { }

  findById(id:string){
    const url = `${this.direccionApi}/rol/findById/${id}`
    return this.http_$.get<Rol>(url);
  }

  findByFilter(filtro:any, page:string){
    const url = `${this.direccionApi}/rol/findByFilter?`+
    `page=${page}`+
    `${filtro.name ? '&nombre='+filtro.name : ''}`

    return this.http_$.get<RolPageable>(url);
  }
  
  createRol(rol:AlterRol){
    return this.http_$.post<boolean>(`${this.direccionApi}/rol/createRol`, rol);
  }

  updateRol(rol:AlterRol){
    return this.http_$.put<number>(`${this.direccionApi}/rol/updateRol`, rol);
  }

  findAllPermisos(){
    return this.http_$.get<Permiso[]>(`${this.direccionApi}/rol/findAllPermisos`);
  }

  builderNewRol(formularioRol:any, permisos: Permiso[]){
      const newRol : AlterRol = {
        id: null,
        name: formularioRol.name,
        fechaRegistro: new Date().toISOString(),
        permisos: permisos
      }
      return newRol;
  }
  
  buildUpdateRol(formularioRol:any, permisosUpdate:any, rolOriginal:Rol){
    const updateRol: AlterRol= {
      id: rolOriginal.id,
      name: formularioRol.name,
      fechaRegistro: new Date().toISOString(),
      permisos: permisosUpdate
    }

    return updateRol;
  }

}