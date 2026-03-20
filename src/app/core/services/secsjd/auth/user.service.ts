import { inject, Injectable } from '@angular/core';
import { AlterUsuarioApp, LoginUsuario, Rol, UserToken, UsuarioApp, UsuariosAppPageable, usuarioUpdate, usuarioValido } from '../../../interfaces/models/secsjd/auth/Usuario';
import { HttpClient } from '@angular/common/http';
import { GlobalService } from '../../global.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http_$ = inject(HttpClient);
  private global_$ = inject(GlobalService);

  public Validando:boolean = false;

  private direccionApi = this.global_$.direccionApi.api_secsjd;

  constructor() {

  }

  iniciarSession(user:string, password:string){
    const userPost : LoginUsuario = {
      username: user,
      password: password
    }
    return this.http_$.post<UserToken>(`${this.direccionApi}/login`, userPost)
  }

  findUser(username:string){
    return this.http_$.get<usuarioValido>(`${this.direccionApi}/user/findByUsername/${username}`);
  }

  validarToken(){
    this.Validando = true;
    return this.http_$.get<Boolean>(`${this.direccionApi}/user/validarToken`);
  }

  updatePasswordUsuario(usuarioUpdate: usuarioUpdate){
    return this.http_$.put<usuarioValido>(`${this.direccionApi}/user/changePassword`,usuarioUpdate)
  }

  findByFilter(filtro:any, page:string){
    const url = `${this.direccionApi}/user/findByFilter?`+
    `page=${page}`+
    `${filtro.apellidos ? '&apellidos='+filtro.apellidos : ''}`+
    `${filtro.username ? '&username='+filtro.username : ''}`

    return this.http_$.get<UsuariosAppPageable>(url);
  }

  createUser(usuario:AlterUsuarioApp){
    return this.http_$.post<boolean>(`${this.direccionApi}/user/createUser`, usuario);
  }

  updateUser(usuario:AlterUsuarioApp){
    return this.http_$.put<number>(`${this.direccionApi}/user/updateUser`, usuario);
  }

  findAllRol(){
    return this.http_$.get<Rol[]>(`${this.direccionApi}/user/findAllRol`);
  }

  findById(id:string){
    return this.http_$.get<UsuarioApp>(`${this.direccionApi}/user/findById/${id}`);
  }

  builderNewUser(formularioUser:any, roles: Rol[]){
    const newUser : AlterUsuarioApp = {
      id: null,
      username: formularioUser.username,
      dni: formularioUser.dni,
      nombres: formularioUser.nombres,
      apellidos: formularioUser.apellidos,
      cargo: formularioUser.cargo,
      deBaja: false,
      fechaRegistro: new Date().toISOString(),
      fechaBaja: null,
      roles: roles
    }
    return newUser;
  }

  buildUpdateUser(formularioUser:any, rolesUpdate:any, usuarioOriginial:UsuarioApp){
    const updateUser: AlterUsuarioApp= {
      apellidos: formularioUser.apellidos,
      cargo: formularioUser.cargo,
      deBaja: formularioUser.deBaja,
      roles: rolesUpdate,
      id: usuarioOriginial.id,
      username: formularioUser.username,
      dni: formularioUser.dni,
      nombres: formularioUser.nombres,
      fechaRegistro: usuarioOriginial.fechaRegistro,
      fechaBaja: usuarioOriginial.fechaBaja
    }

    return updateUser;
  }

  buildUpdatePasswordUser(id:number, username:string, password:string):usuarioUpdate{
    const updatePasswordUser: usuarioUpdate = {
      id: id,
      username: username,
      password: password
    }
    return updatePasswordUser;
  }

}
