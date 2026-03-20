import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { GlobalService } from '../../global.service';
import { ServicioShort } from '../../../interfaces/models/lolimsa/servicios/Servicios';

@Injectable({
  providedIn: 'root'
})
export class ServiciosService {

  private http_$ = inject(HttpClient);
  private global_$ = inject(GlobalService);
  
  private direccionApi = this.global_$.direccionApi.api_secsjd;

  constructor() { }

  findServiciosShortTerapia(){
    const url = `${this.direccionApi}/servicios/findServiciosShortTerapia`;
    return this.http_$
      .get<ServicioShort[]>(url);
  }

}
