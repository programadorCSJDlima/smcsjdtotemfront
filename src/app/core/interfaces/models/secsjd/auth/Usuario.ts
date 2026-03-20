import { Pageable, Sort } from "../../../http/Pageable";

export interface usuario{
    id: number;
    username: string;
    password: string;
    dni: string;
    roles: Rol[];
}

export interface usuarioUpdate{
    id: number;
    username: string;
    password: string;
}

export interface usuarioValido{
    id:number;
    username: string;
    roles: Rol[];
}

export interface UserToken {
    Message:  string;
    Username: string;
    token:    string;
}

export interface LoginUsuario {
    username: string;
    password: string;
}

export interface Rol {
    id: number;
    name: string;
    fechaRegistro: string;
    permisos: Permiso[];
}

export interface AlterRol {
    id: number|null|undefined;
    name: string|null|undefined;
    fechaRegistro: string|null|undefined;
    permisos: Permiso[]|null|undefined;
}

export interface Permiso {
    id: number;
    permiso: string;
    descripcion: string;
}

export interface UsuarioApp{
    id: number;
    username: string;
    dni: string;
    nombres: string;
    apellidos: string;
    cargo: string;
    deBaja: boolean;
    fechaRegistro: string;
    fechaBaja: string;
    roles: Rol[]
}

export interface AlterUsuarioApp{
    id: number|undefined|null;
    username: string|undefined|null;
    dni: string|undefined|null;
    nombres: string|undefined|null;
    apellidos: string|undefined|null;
    cargo: string|undefined|null;
    deBaja: boolean|undefined|null;
    fechaRegistro: string|undefined|null;
    fechaBaja: string|undefined|null;
    roles: Rol[]|undefined|null;
}

export interface UsuariosAppPageable {
    totalPages:       number;
    totalElements:    number;
    size:             number;
    content:          UsuarioApp[];
    number:           number;
    sort:             Sort;
    numberOfElements: number;
    first:            boolean;
    last:             boolean;
    pageable:         Pageable;
    empty:            boolean;
}

export interface RolPageable {
    totalPages:       number;
    totalElements:    number;
    size:             number;
    content:          Rol[];
    number:           number;
    sort:             Sort;
    numberOfElements: number;
    first:            boolean;
    last:             boolean;
    pageable:         Pageable;
    empty:            boolean;
}