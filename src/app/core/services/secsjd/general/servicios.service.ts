import { inject, Injectable } from '@angular/core';
import { ServicioShort } from '../../../interfaces/models/lolimsa/servicios/Servicios';
import { HttpClient } from '@angular/common/http';
import { GlobalService } from '../../global.service';

@Injectable({
  providedIn: 'root'
})
export class ServiciosService {

  private http_$ = inject(HttpClient);
  private global_$ = inject(GlobalService);
  
  private direccionApi = this.global_$.direccionApi.api_secsjd;

  constructor() { }

  findServiciosShortTerapia(){
    const url = `${this.direccionApi}/serviciosSe/findServiciosShortTerapia`;
    return this.http_$
      .get<ServicioShort[]>(url);
  }
}
