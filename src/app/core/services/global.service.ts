import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  public version: string = 'v1.0.0'

  //public modoOscuro = signal<boolean>(false);

  public fromRuta = signal<null|string>(null);

  public direccionApi = {
    api_secsjd: 'http://10.10.0.145:8085', //PRUEBAS
    //api_secsjd: 'http://172.16.0.27:8081', //PRODUCCION
  }
  
  public direccionThis = {
    dominio: 'http://localhost:4200' //PRUEBAS
    //dominio: 'http://172.16.0.26/TOTEM' //PRODUCCION
  }

  public rutasApiPublicas = [
    `${this.direccionApi.api_secsjd}/areas/findAll`,
    `${this.direccionApi.api_secsjd}/medicamentos/findByFilter`,
    `${this.direccionApi.api_secsjd}/leads/findAllEstados`,
    `${this.direccionApi.api_secsjd}/leads/findAllCanales`,
  ]

  public anchoVentana = signal<number>(1900);
  public altoVentana = signal<number>(1080);

  public isCelular(){
    return this.anchoVentana() < 600 ? true : false;
  }

  constructor(){
    if (typeof window !== 'undefined'){
      //this.isDarkMode();
      this.setAnchoVentana();
      this.setAltoVentana();
    }
  }

  setAnchoVentana(){
    this.anchoVentana.set(window.innerWidth);
  }

  setAltoVentana(){
    this.altoVentana.set(window.innerHeight);
  }
/*
  isDarkMode(){
    if(localStorage.getItem('modoOscuro')){
      this.modoOscuro.set(true);
    }else{
      this.modoOscuro.set(false);
    }
  }

  changeModoOscuro(){
    if(this.modoOscuro()){
      localStorage.removeItem('modoOscuro');
      this.modoOscuro.set(false);
    }else{
      localStorage.setItem('modoOscuro', 'true');
      this.modoOscuro.set(true);
    }
  }
*/
}
